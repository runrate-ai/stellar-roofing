import { q } from './db';
import { addDays, centralDay, dayStart, mondayOf, weekDays } from './time';
import { callsForUser, dayCallStats, fetchCalls } from './calls';
import { CALLER_PRESETS } from './callers';
import { fetchAppointments } from './appointments';
import { fetchPipelineResults } from './results';
import { PERSON_RESULTS } from './calls';

function workedSeconds(shift, breaks, now) {
  const start = new Date(shift.clock_in).getTime();
  const end = shift.clock_out ? new Date(shift.clock_out).getTime() : now;
  let off = 0;
  for (const b of breaks) {
    const from = Math.max(start, new Date(b.start_at).getTime());
    const to = Math.min(end, b.end_at ? new Date(b.end_at).getTime() : now);
    if (to > from) off += to - from;
  }
  return { worked: Math.max(0, Math.floor((end - start - off) / 1000)), breakSeconds: Math.floor(off / 1000) };
}

export async function clockStatus(userId) {
  const rows = await q(
    `SELECT s.id, s.clock_in, b.start_at AS break_start, b.kind AS break_kind
     FROM team_shifts s LEFT JOIN team_breaks b ON b.shift_id=s.id AND b.end_at IS NULL
     WHERE s.user_id=$1 AND s.clock_out IS NULL`, [userId]);
  if (!rows[0]) return { state: 'out' };
  return {
    state: rows[0].break_start ? 'break' : 'in', clockIn: rows[0].clock_in,
    breakStart: rows[0].break_start || null, breakKind: rows[0].break_start ? rows[0].break_kind || 'break' : null,
  };
}

export async function clockAction(userId, action) {
  let rows;
  if (action === 'in') {
    rows = await q(`INSERT INTO team_shifts (user_id, clock_in) VALUES ($1, now())
      ON CONFLICT (user_id) WHERE clock_out IS NULL DO NOTHING RETURNING id`, [userId]);
  } else if (action === 'break' || action === 'lunch') {
    rows = await q(`INSERT INTO team_breaks (shift_id, kind)
      SELECT id, $2 FROM team_shifts WHERE user_id=$1 AND clock_out IS NULL
      ON CONFLICT (shift_id) WHERE end_at IS NULL DO NOTHING RETURNING shift_id AS id`, [userId, action]);
  } else if (action === 'resume') {
    rows = await q(`UPDATE team_breaks SET end_at=now() WHERE end_at IS NULL
      AND shift_id IN (SELECT id FROM team_shifts WHERE user_id=$1 AND clock_out IS NULL) RETURNING shift_id AS id`, [userId]);
  } else if (action === 'out') {
    rows = await q(`WITH s AS (
        UPDATE team_shifts SET clock_out=now() WHERE user_id=$1 AND clock_out IS NULL AND clock_in < now() RETURNING id
      ), b AS (
        UPDATE team_breaks SET end_at=now() WHERE end_at IS NULL AND shift_id IN (SELECT id FROM s) RETURNING id
      ) SELECT id FROM s`, [userId]);
  } else {
    return false;
  }
  // The shift that changed, or false if nothing did.
  return rows[0]?.id || false;
}

// Paid hours an admin set by hand, keyed "userId|day".
async function dayHours(fromDay, toDay, userIds) {
  if (!userIds.length) return new Map();
  const rows = await q(
    `SELECT h.user_id, h.work_day::text AS day, h.paid_seconds, h.reason, u.name AS editor, h.updated_at
     FROM team_day_hours h JOIN team_users u ON u.id=h.editor_id
     WHERE h.work_day >= $1 AND h.work_day <= $2 AND h.user_id = ANY($3::uuid[])`, [fromDay, toDay, userIds]);
  return new Map(rows.map((r) => [`${r.user_id}|${r.day}`, { seconds: r.paid_seconds, reason: r.reason, editor: r.editor, at: r.updated_at }]));
}

export async function setStartDate({ userId, startDate, editorId }) {
  const rows = await q('UPDATE team_users SET start_date=$1 WHERE id=$2 RETURNING id', [startDate, userId]);
  if (!rows[0]) return { error: 'Person not found.' };
  await q('INSERT INTO team_admin_actions (admin_id, user_id, action, detail) VALUES ($1,$2,$3,$4)', [editorId, userId, 'set-start-date', startDate || 'cleared']);
  return { ok: true };
}

export async function setDayHours({ userId, day, seconds, reason, editorId }) {
  if (seconds === null) {
    const rows = await q('DELETE FROM team_day_hours WHERE user_id=$1 AND work_day=$2 RETURNING paid_seconds', [userId, day]);
    if (rows[0]) await q('INSERT INTO team_admin_actions (admin_id, user_id, action, detail) VALUES ($1,$2,$3,$4)', [editorId, userId, 'clear-paid-hours', `${day}: was ${rows[0].paid_seconds}s. ${reason}`]);
    return { ok: true };
  }
  await q(`INSERT INTO team_day_hours (user_id, work_day, paid_seconds, reason, editor_id) VALUES ($1,$2,$3,$4,$5)
    ON CONFLICT (user_id, work_day) DO UPDATE SET paid_seconds=EXCLUDED.paid_seconds, reason=EXCLUDED.reason, editor_id=EXCLUDED.editor_id, updated_at=now()`,
  [userId, day, seconds, reason, editorId]);
  await q('INSERT INTO team_admin_actions (admin_id, user_id, action, detail) VALUES ($1,$2,$3,$4)', [editorId, userId, 'set-paid-hours', `${day}: ${seconds}s. ${reason}`]);
  return { ok: true };
}

// Paid hours count in quarter hours, to the nearest quarter: 1-7 minutes
// past a quarter round down, 8-14 round up (Brandon, 2026-11-29).
export const QUARTER = 900;
export function roundQuarter(seconds) {
  return Math.round((seconds || 0) / QUARTER) * QUARTER;
}

// Straight pay: hourly rate times paid hours. No overtime (Brandon, 2026-11-24).
function pay(rate, seconds) {
  if (rate === null) return null;
  return Math.round((seconds / 3600) * rate * 100) / 100;
}

// The weekday someone is paid: set on the person, else the caller default.
export function payDayOf(user) {
  if (user.pay_day !== null && user.pay_day !== undefined) return Number(user.pay_day);
  const preset = CALLER_PRESETS.find((c) => c.ghlUserId && c.ghlUserId === user.ghl_user_id);
  return preset?.payDay ?? null;
}

const dow = (ymd) => new Date(`${ymd}T12:00:00Z`).getUTCDay();
// The first payday on or after a day.
function paydayOnOrAfter(day, payDay) {
  return addDays(day, (payDay - dow(day) + 7) % 7);
}
// A payday pays the 7 days ending on the payday itself, payday included.
function periodPaidOn(payday) {
  return { from: addDays(payday, -6), to: payday };
}

// Hours, calls and pay for every day from fromDay to toDay (Central). Days
// before someone's start date are left out, and so are people who had not
// started yet.
async function rangeReport(fromDay, toDay, onlyUserId, { refresh = true } = {}) {
  const days = [];
  for (let day = fromDay; day <= toDay; day = addDays(day, 1)) days.push(day);
  const start = dayStart(fromDay);
  const end = dayStart(addDays(toDay, 1));
  const now = Date.now();
  const users = await q(
    `SELECT id, name, username, role, active, ghl_user_id, caller_numbers, hourly_rate, pay_day, start_date::text AS start_date, paid_through::text AS paid_through FROM team_users
     WHERE ($1::uuid IS NULL OR id=$1::uuid) ORDER BY role DESC, name`, [onlyUserId]);
  const shifts = await q(
    `SELECT id, user_id, clock_in, clock_out FROM team_shifts
     WHERE clock_in >= $1 AND clock_in < $2 AND ($3::uuid IS NULL OR user_id=$3::uuid) ORDER BY clock_in`,
    [start.toISOString(), end.toISOString(), onlyUserId]);
  const breaks = shifts.length
    ? await q('SELECT shift_id, start_at, end_at FROM team_breaks WHERE shift_id = ANY($1::uuid[])', [shifts.map((s) => s.id)])
    : [];
  const edited = shifts.length
    ? await q('SELECT DISTINCT shift_id FROM team_edits WHERE shift_id = ANY($1::uuid[])', [shifts.map((s) => s.id)])
    : [];
  const editedIds = new Set(edited.map((e) => e.shift_id));
  const callData = await fetchCalls(start, end, { refresh });
  const setHours = await dayHours(fromDay, toDay, users.map((u) => u.id));

  const people = [];
  for (const user of users) {
    const mine = shifts.filter((s) => s.user_id === user.id).map((s) => {
      const { worked, breakSeconds } = workedSeconds(s, breaks.filter((b) => b.shift_id === s.id), now);
      return { id: s.id, day: centralDay(s.clock_in), clockIn: s.clock_in, clockOut: s.clock_out, workedSeconds: worked, breakSeconds, edited: editedIds.has(s.id) };
    });
    const started = (day) => !user.start_date || day >= user.start_date || mine.some((s) => s.day === day) || setHours.has(`${user.id}|${day}`);
    const userCalls = callsForUser(callData.calls, user).filter((c) => started(c.day));
    const myDays = days.filter(started);
    // Not started yet in this range: leave them off.
    if (!myDays.length) continue;
    // Admins who don't work the phones stay off the board; admins who do stay on it.
    if (user.role === 'admin' && !mine.length && !userCalls.length) continue;
    const rows = myDays.map((day) => {
      const dayShifts = mine.filter((s) => s.day === day);
      const clocked = dayShifts.reduce((n, s) => n + s.workedSeconds, 0);
      const override = setHours.get(`${user.id}|${day}`) || null;
      const calls = dayCallStats(userCalls, day, mine);
      return {
        day, shifts: dayShifts, clockedSeconds: clocked, workedSeconds: override ? override.seconds : roundQuarter(clocked),
        paidOverride: override, activeSeconds: calls?.activeSeconds || 0, calls,
      };
    });
    // Work weeks, Monday to Sunday.
    const weeks = [];
    for (const r of rows) {
      const monday = mondayOf(r.day);
      let w = weeks.find((x) => x.monday === monday);
      if (!w) { w = { monday, ending: addDays(monday, 6), paidSeconds: 0, daysWorked: 0 }; weeks.push(w); }
      w.paidSeconds += r.workedSeconds;
      if (r.workedSeconds > 0) w.daysWorked += 1;
    }
    const rate = user.hourly_rate === null ? null : Number(user.hourly_rate);
    for (const w of weeks) {
      w.estimatedPay = pay(rate, w.paidSeconds);
    }
    // Paid hours: what an admin set for the day, else the clocked hours rounded to the quarter.
    const totalSeconds = rows.reduce((n, r) => n + r.workedSeconds, 0);
    people.push({
      id: user.id, name: user.name, username: user.username, role: user.role, active: user.active, payDay: payDayOf(user), startDate: user.start_date, paidThrough: user.paid_through || null, status: await clockStatus(user.id), days: rows, weeks, totalSeconds,
      daysWorked: rows.filter((r) => r.workedSeconds > 0).length,
      clockedSeconds: rows.reduce((n, r) => n + r.clockedSeconds, 0), activeSeconds: rows.reduce((n, r) => n + r.activeSeconds, 0),
      hourlyRate: rate, estimatedPay: pay(rate, totalSeconds),
      totals: {
        dials: rows.reduce((n, r) => n + (r.calls?.dials || 0), 0),
        answered: rows.reduce((n, r) => n + (r.calls?.answered || 0), 0),
        conversations: rows.reduce((n, r) => n + (r.calls?.conversations || 0), 0),
        talkSeconds: rows.reduce((n, r) => n + (r.calls?.talkSeconds || 0), 0),
        talkMissing: rows.reduce((n, r) => n + (r.calls?.talkMissing || 0), 0),
        offClock: rows.reduce((n, r) => n + (r.calls?.offClock || 0), 0),
      },
    });
  }
  return { days, people, callsConnected: callData.ok, ghlConnected: callData.ghlOk, wavvConnected: callData.wavvOk, wavvConfigured: callData.wavvConfigured, callsPartial: callData.partial, callsUpdatedAt: callData.updatedAt };
}

// Today so far for one person: time worked, lunch, breaks and each clock event.
export async function todaySummary(userId) {
  const day = centralDay();
  const now = Date.now();
  const shifts = await q(
    `SELECT id, clock_in, clock_out FROM team_shifts WHERE user_id=$1 AND clock_in >= $2 AND clock_in < $3 ORDER BY clock_in`,
    [userId, dayStart(day).toISOString(), dayStart(addDays(day, 1)).toISOString()]);
  const breaks = shifts.length
    ? await q('SELECT shift_id, start_at, end_at, kind FROM team_breaks WHERE shift_id = ANY($1::uuid[]) ORDER BY start_at', [shifts.map((s) => s.id)])
    : [];
  let worked = 0; let lunch = 0; let rest = 0;
  const events = [];
  for (const s of shifts) {
    const mine = breaks.filter((b) => b.shift_id === s.id);
    worked += workedSeconds(s, mine, now).worked;
    events.push({ type: 'in', at: s.clock_in });
    for (const b of mine) {
      const seconds = Math.max(0, Math.floor(((b.end_at ? new Date(b.end_at).getTime() : now) - new Date(b.start_at).getTime()) / 1000));
      if (b.kind === 'lunch') lunch += seconds; else rest += seconds;
      events.push({ type: b.kind === 'lunch' ? 'lunch' : 'break', at: b.start_at, end: b.end_at, seconds });
    }
    if (s.clock_out) events.push({ type: 'out', at: s.clock_out });
  }
  return { day, workedSeconds: worked, lunchSeconds: lunch, breakSeconds: rest, firstIn: shifts[0]?.clock_in || null, events };
}

// Payments recorded with "Mark as paid", newest first.
async function paymentsFor(userIds) {
  if (!userIds.length) return [];
  return q(
    `SELECT p.id, p.user_id, p.period_from::text AS period_from, p.period_to::text AS period_to, p.payday::text AS payday,
       p.seconds, p.hourly_rate, p.amount, p.note, p.paid_at, p.voided_at, p.days, u.name AS paid_by_name, v.name AS voided_by_name
     FROM team_payments p LEFT JOIN team_users u ON u.id=p.paid_by LEFT JOIN team_users v ON v.id=p.voided_by
     WHERE p.user_id = ANY($1::uuid[]) ORDER BY p.paid_at DESC`, [userIds]);
}
const num = (v) => (v === null || v === undefined ? null : Number(v));
const sumSeconds = (days) => days.reduce((n, d) => n + d.workedSeconds, 0);
const coveredBy = (payments, day) => payments.find((x) => !x.voided_at && day >= x.period_from && day <= x.period_to);
const countable = (d) => d.workedSeconds > 0 || d.shifts.length > 0;

// What each caller is owed: every worked day not yet marked paid, up to the
// next payday, plus their pay history. Read from saved records only, so it
// loads fast.
// The current pay period normally starts on its Monday. Days left over from a
// week that was only partly paid (paid through a Friday, say) join it.
function currentStart(payday, paidThrough) {
  const start = periodPaidOn(payday).from;
  if (!paidThrough) return start;
  const next = addDays(paidThrough, 1);
  return next < start && next > addDays(start, -7) ? next : start;
}

export async function payReport() {
  const today = centralDay();
  const from = addDays(today, -90);
  const report = await rangeReport(from, today, null, { refresh: false });
  const callers = report.people.filter((p) => p.role === 'caller' && p.active);
  const payments = await paymentsFor(callers.map((p) => p.id));
  const people = callers.map((p) => {
    const mine = payments.filter((x) => x.user_id === p.id);
    const daysIn = (x) => p.days.filter((d) => d.day >= x.period_from && d.day <= x.period_to);
    const history = mine.slice(0, 30).map((x) => {
      // Hours entered on these days after it was marked paid are still owed.
      const added = x.voided_at || x.period_from < from ? 0 : Math.max(0, sumSeconds(daysIn(x)) - Number(x.seconds));
      return {
        id: x.id, from: x.period_from, to: x.period_to, payday: x.payday, seconds: Number(x.seconds), hourlyRate: num(x.hourly_rate),
        amount: num(x.amount), note: x.note, paidAt: x.paid_at, paidBy: x.paid_by_name, voidedAt: x.voided_at, voidedBy: x.voided_by_name,
        addedSeconds: added, addedPay: pay(p.hourlyRate, added),
        days: (typeof x.days === 'string' ? JSON.parse(x.days) : x.days || []).map((d) => ({ ...d, pay: pay(num(x.hourly_rate), d.seconds) })),
      };
    });
    const live = history.filter((x) => !x.voidedAt);
    const base = { id: p.id, name: p.name, hourlyRate: p.hourlyRate, payDay: p.payDay, paidThrough: p.paidThrough, status: p.status, lastPayment: live[0] || null, history };
    if (p.payDay === null) return base;
    const current = paydayOnOrAfter(today, p.payDay);
    const unpaid = p.days.filter((d) => d.day <= today && countable(d) && !coveredBy(mine, d.day) && !(p.paidThrough && d.day <= p.paidThrough));
    const extraSeconds = live.reduce((n, x) => n + x.addedSeconds, 0);
    const curStart = currentStart(current, p.paidThrough);
    const weekOf = (day) => (day >= curStart ? current : paydayOnOrAfter(day, p.payDay));
    // One section per work week (Monday to Saturday, paid Saturday), oldest first.
    const paydays = [...new Set([...unpaid.map((d) => weekOf(d.day)), current])].sort();
    const weeks = paydays.map((payday) => {
      const start = payday === current ? curStart : periodPaidOn(payday).from;
      const days = unpaid.filter((d) => weekOf(d.day) === payday);
      const extra = payday === current ? extraSeconds : 0;
      const seconds = sumSeconds(days) + extra;
      return {
        payday, current: payday === current, finished: payday < today,
        // A week is labelled Monday to payday; Sunday counts only if someone worked it.
        from: start !== periodPaidOn(payday).from || days.some((d) => d.day === start) ? start : addDays(start, 1), to: payday,
        seconds, pay: pay(p.hourlyRate, seconds), extraSeconds: extra, extraPay: pay(p.hourlyRate, extra),
        paid: live.find((x) => x.payday === payday) || null,
        days: days.map((d) => ({
          day: d.day, seconds: d.workedSeconds, clockedSeconds: d.clockedSeconds, setByHand: Boolean(d.paidOverride),
          open: d.shifts.some((x) => !x.clockOut), pay: pay(p.hourlyRate, d.workedSeconds),
        })),
      };
    });
    const seconds = weeks.reduce((n, w) => n + w.seconds, 0);
    const open = weeks.filter((w) => w.seconds > 0 || (w.current && !w.paid));
    return { ...base, next: { payday: current, seconds, pay: pay(p.hourlyRate, seconds) }, weeks: open };
  });
  return { today, people };
}

// Record a payment for one work week: the days in the week ending on that
// payday that aren't marked paid yet, at the hours and rate right now.
export async function markPaid({ userId, payday, note, editorId }) {
  const today = centralDay();
  const to = payday < today ? payday : today;
  const report = await rangeReport(addDays(to, -90), to, userId, { refresh: false });
  const person = report.people[0];
  if (!person) return { error: 'Person not found.' };
  const current = person.payDay === null ? null : paydayOnOrAfter(today, person.payDay);
  const curStart = current ? currentStart(current, person.paidThrough) : null;
  const weekFrom = payday === current ? curStart : periodPaidOn(payday).from;
  const mine = await paymentsFor([userId]);
  const unpaid = person.days.filter((d) => d.day >= weekFrom && d.day <= to && (payday === current || !curStart || d.day < curStart)
    && countable(d) && !coveredBy(mine, d.day) && !(person.paidThrough && d.day <= person.paidThrough));
  // Hours added after an earlier payment on days it covered go with this week's pay.
  const extra = payday !== current ? 0 : mine.filter((x) => !x.voided_at && x.period_from >= addDays(to, -90)).reduce((n, x) => {
    const now = sumSeconds(person.days.filter((d) => d.day >= x.period_from && d.day <= x.period_to));
    return n + Math.max(0, now - Number(x.seconds));
  }, 0);
  if (!unpaid.length && !extra) return { error: 'Nothing unpaid in that week.' };
  const seconds = sumSeconds(unpaid) + extra;
  const periodFrom = weekFrom;
  const amount = pay(person.hourlyRate, seconds);
  const extraNote = extra ? `Includes ${(extra / 3600).toFixed(2)} hrs added after an earlier payment.` : '';
  const fullNote = [String(note || '').trim().slice(0, 300), extraNote].filter(Boolean).join(' ') || null;
  const rows = await q(
    `INSERT INTO team_payments (user_id, period_from, period_to, payday, seconds, hourly_rate, amount, note, paid_by, days)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb) RETURNING id`,
    [userId, periodFrom, to, payday, seconds, person.hourlyRate, amount, fullNote, editorId,
      JSON.stringify(unpaid.map((d) => ({ day: d.day, seconds: d.workedSeconds, setByHand: Boolean(d.paidOverride) })))]);
  // An extra amount is now paid: move the earlier payments' recorded hours up so it isn't owed twice.
  if (extra) {
    for (const x of mine.filter((y) => !y.voided_at)) {
      const now = sumSeconds(person.days.filter((d) => d.day >= x.period_from && d.day <= x.period_to));
      if (now > Number(x.seconds)) await q('UPDATE team_payments SET seconds=$1 WHERE id=$2', [now, x.id]);
    }
  }
  return { ok: true, id: rows[0].id, amount, seconds, from: periodFrom, to };
}

export async function undoPayment({ paymentId, editorId }) {
  const rows = await q('UPDATE team_payments SET voided_at=now(), voided_by=$2 WHERE id=$1 AND voided_at IS NULL RETURNING user_id', [paymentId, editorId]);
  return rows[0] ? { ok: true, userId: rows[0].user_id } : { error: 'Payment not found or already undone.' };
}

export async function weekReport(monday, onlyUserId = null, opts = {}) {
  const report = await rangeReport(monday, addDays(monday, 6), onlyUserId, opts);
  return { week: monday, ...report, days: weekDays(monday) };
}

// Payroll month: every Monday-Sunday work week that ends in the month, so a
// week is never split between two months.
export function monthWeeks(month) {
  const first = `${month}-01`;
  const [y, m] = month.split('-').map(Number);
  const last = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  let sunday = addDays(mondayOf(first), 6);
  if (sunday < first) sunday = addDays(sunday, 7);
  const mondays = [];
  for (; sunday <= last; sunday = addDays(sunday, 7)) mondays.push(addDays(sunday, -6));
  return mondays;
}

export async function monthReport(month, opts = {}) {
  const mondays = monthWeeks(month);
  const report = await rangeReport(mondays[0], addDays(mondays[mondays.length - 1], 6), null, opts);
  return { month, mondays, ...report };
}

// Read-only call report for the GHL dashboard: names and totals only, no pay
// and no customer data.
export async function callReport(from, to, { refresh = false } = {}) {
  const days = [];
  for (let day = from; day <= to; day = addDays(day, 1)) days.push(day);
  const start = dayStart(from);
  const end = dayStart(addDays(to, 1));
  const now = Date.now();
  const users = await q('SELECT id, ghl_user_id FROM team_users WHERE ghl_user_id = ANY($1::text[])', [CALLER_PRESETS.map((c) => c.ghlUserId)]);
  const shifts = users.length
    ? await q(
      `SELECT id, user_id, clock_in, clock_out FROM team_shifts
       WHERE clock_in >= $1 AND clock_in < $2 AND user_id = ANY($3::uuid[]) ORDER BY clock_in`,
      [start.toISOString(), end.toISOString(), users.map((u) => u.id)])
    : [];
  const breaks = shifts.length
    ? await q('SELECT shift_id, start_at, end_at FROM team_breaks WHERE shift_id = ANY($1::uuid[])', [shifts.map((s) => s.id)])
    : [];
  const setHours = await dayHours(from, to, users.map((u) => u.id));
  const [callData, appointmentData, pipelineData] = await Promise.all([
    fetchCalls(start, end, { refresh }), fetchAppointments(start, end), fetchPipelineResults(start, end),
  ]);

  const people = CALLER_PRESETS.map((caller) => {
    const account = users.find((u) => u.ghl_user_id === caller.ghlUserId);
    const mine = account ? shifts.filter((s) => s.user_id === account.id).map((s) => ({
      day: centralDay(s.clock_in), clockIn: s.clock_in, clockOut: s.clock_out,
      workedSeconds: workedSeconds(s, breaks.filter((b) => b.shift_id === s.id), now).worked,
    })) : [];
    const calls = callsForUser(callData.calls, { ghl_user_id: caller.ghlUserId, caller_numbers: caller.numbers });
    const appointments = appointmentData.appointments.filter((a) => a.userId === caller.ghlUserId);
    // WAVV callers pick a result on each call; GHL callers' results come from
    // their pipeline, which has no per-call link, so "no result" is unknown there.
    const fromPipeline = Boolean(caller.pipelineId);
    const results = fromPipeline
      ? pipelineData.results.filter((r) => r.userId === caller.ghlUserId)
      : calls.filter((c) => c.wavv && PERSON_RESULTS.has(c.result)).map((c) => ({ result: c.result, at: c.at }));
    const resultsOk = fromPipeline ? pipelineData.ok : callData.wavvOk;
    const noResult = fromPipeline ? null : calls.filter((c) => c.wavv && !c.result).length;
    const rows = days.map((day) => {
      const dayShifts = mine.filter((s) => s.day === day);
      const override = account ? setHours.get(`${account.id}|${day}`) : null;
      return {
        day, workedSeconds: override ? override.seconds : roundQuarter(dayShifts.reduce((n, s) => n + s.workedSeconds, 0)), calls: dayCallStats(calls, day, mine),
        appointments: appointments.filter((a) => centralDay(a.bookedAt) === day).length,
        results: results.filter((r) => centralDay(r.at) === day).length,
      };
    });
    const sum = (field) => rows.reduce((n, r) => n + (r.calls?.[field] || 0), 0);
    const count = (...names) => results.filter((r) => names.includes(r.result)).length;
    return {
      key: caller.key,
      name: caller.name,
      onTimesheet: Boolean(account),
      resultsOk,
      resultSource: fromPipeline ? 'pipeline' : 'dialer',
      rows,
      totals: {
        results: results.length,
        interested: count('interested', 'callback', 'appointment_requested', 'appointment'),
        notInterested: count('not_interested'),
        wrongNumber: count('wrong_number'),
        dnc: count('dnc'),
        noResult,
        dials: sum('dials'), thirty: sum('thirty'), oneMinute: sum('conversations'), talkSeconds: sum('talkSeconds'),
        offClock: account ? sum('offClock') : 0, workedSeconds: rows.reduce((n, r) => n + r.workedSeconds, 0),
        appointments: appointments.length,
        upcoming: appointments.filter((a) => new Date(a.startsAt).getTime() > now).length,
      },
    };
  });
  return { from, to, days, people, ghlOk: callData.ghlOk, wavvOk: callData.wavvOk, appointmentsOk: appointmentData.ok, partial: callData.partial, updatedAt: callData.updatedAt };
}

// A shift that is still running: only its start time changes, and it stays open.
async function moveOpenClockIn(existing, clockIn, reason, editorId) {
  if (clockIn > new Date()) return { error: 'Clock in cannot be in the future.' };
  const breaks = await q('SELECT start_at, end_at FROM team_breaks WHERE shift_id=$1 ORDER BY start_at', [existing.id]);
  if (breaks.some((b) => new Date(b.start_at) < clockIn)) return { error: 'Clock in must be before their first break.' };
  const overlap = await q(
    `SELECT id FROM team_shifts WHERE user_id=$1 AND id<>$2 AND clock_in < now() AND COALESCE(clock_out, now()) > $3 LIMIT 1`,
    [existing.user_id, existing.id, clockIn.toISOString()]);
  if (overlap.length) return { error: 'This overlaps another shift for that person.' };
  await q('UPDATE team_shifts SET clock_in=$1 WHERE id=$2', [clockIn.toISOString(), existing.id]);
  await q('INSERT INTO team_edits (shift_id, editor_id, reason, before_value, after_value) VALUES ($1,$2,$3,$4::jsonb,$5::jsonb)', [
    existing.id, editorId, reason, JSON.stringify({ clockIn: existing.clock_in, clockOut: null, breaks }),
    JSON.stringify({ clockIn: clockIn.toISOString(), clockOut: null }),
  ]);
  return { ok: true };
}

export async function saveShift({ shiftId, userId, clockIn, clockOut, breakMinutes, reason, editorId }) {
  const existing = shiftId ? (await q('SELECT id, user_id, clock_in, clock_out FROM team_shifts WHERE id=$1', [shiftId]))[0] : null;
  if (shiftId && !existing) return { error: 'That shift no longer exists.' };
  const owner = existing?.user_id || userId;
  if (!owner) return { error: 'Pick a person.' };
  if (existing && !existing.clock_out && !clockOut) return moveOpenClockIn(existing, clockIn, reason, editorId);
  if (!clockOut || clockOut <= clockIn) return { error: 'Clock out must be after clock in.' };
  if (clockOut > new Date()) return { error: 'Clock out cannot be in the future.' };
  const totalMinutes = (clockOut - clockIn) / 60000;
  if (!Number.isFinite(breakMinutes) || breakMinutes < 0 || breakMinutes >= totalMinutes) return { error: 'Break must be shorter than the shift.' };
  const overlap = await q(
    `SELECT id FROM team_shifts WHERE user_id=$1 AND ($2::uuid IS NULL OR id<>$2::uuid)
     AND clock_in < $4 AND COALESCE(clock_out, now()) > $3 LIMIT 1`,
    [owner, shiftId || null, clockIn.toISOString(), clockOut.toISOString()]);
  if (overlap.length) return { error: 'This overlaps another shift for that person.' };

  const before = existing ? {
    clockIn: existing.clock_in, clockOut: existing.clock_out,
    breaks: await q('SELECT start_at, end_at FROM team_breaks WHERE shift_id=$1 ORDER BY start_at', [existing.id]),
  } : null;
  let id = existing?.id;
  if (id) {
    await q('UPDATE team_shifts SET clock_in=$1, clock_out=$2 WHERE id=$3', [clockIn.toISOString(), clockOut.toISOString(), id]);
  } else {
    id = (await q('INSERT INTO team_shifts (user_id, clock_in, clock_out) VALUES ($1,$2,$3) RETURNING id', [owner, clockIn.toISOString(), clockOut.toISOString()]))[0].id;
  }
  await q('DELETE FROM team_breaks WHERE shift_id=$1', [id]);
  if (breakMinutes > 0) {
    const startAt = new Date(clockIn.getTime() + ((totalMinutes - breakMinutes) / 2) * 60000);
    await q('INSERT INTO team_breaks (shift_id, start_at, end_at) VALUES ($1,$2,$3)', [id, startAt.toISOString(), new Date(startAt.getTime() + breakMinutes * 60000).toISOString()]);
  }
  await q('INSERT INTO team_edits (shift_id, editor_id, reason, before_value, after_value) VALUES ($1,$2,$3,$4::jsonb,$5::jsonb)', [
    id, editorId, reason, before ? JSON.stringify(before) : null,
    JSON.stringify({ clockIn: clockIn.toISOString(), clockOut: clockOut.toISOString(), breakMinutes }),
  ]);
  return { ok: true };
}
