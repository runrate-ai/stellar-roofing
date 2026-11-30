import { q } from './db';
import { CALLER_PRESETS } from './callers';

// Posts each booked appointment from the callers' own calendars to a private
// Discord channel, with the WAVV recording of the call that booked it.
// The booking on the GHL calendar is the proof; the call is matched by contact.

const GHL_API = 'https://services.leadconnectorhq.com';
const WAVV_API = 'https://api.wavv.com/v3';
const LOOK_BACK_MS = 6 * 60 * 60 * 1000; // bookings made in the last 6 hours
const CALL_BEFORE_MS = 8 * 60 * 60 * 1000; // the call can be up to 8 hours before the booking
const CALL_AFTER_MS = 30 * 60 * 1000;
const WAIT_FOR_RECORDING_MS = 45 * 60 * 1000; // after this, post without audio
const MAX_FILE_BYTES = 9 * 1024 * 1024; // Discord's webhook upload limit is 10 MB
const SKIP = new Set(['cancelled', 'canceled', 'invalid']);

async function getJson(url, headers) {
  const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(30000), headers });
  if (!res.ok) throw new Error(`${new URL(url).host} ${res.status}`);
  return res.json();
}

const ghl = (path, version) => getJson(`${GHL_API}${path}`, {
  Authorization: `Bearer ${process.env.TEAM_GHL_TOKEN || process.env.GHL_API_TOKEN}`,
  Version: version,
  Accept: 'application/json',
});
const wavv = (path) => getJson(`${WAVV_API}${path}`, { Authorization: `Bearer ${process.env.WAVV_API_KEY}`, Accept: 'application/json' });

function callerFor(calendarId) {
  return CALLER_PRESETS.find((c) => c.calendarIds.includes(calendarId)) || null;
}

async function newBookings(now) {
  const location = process.env.GHL_LOCATION_ID;
  const calendars = CALLER_PRESETS.flatMap((c) => c.calendarIds);
  const lists = await Promise.all(calendars.map(async (calendarId) => {
    const params = new URLSearchParams({
      locationId: location, calendarId,
      startTime: String(now - 2 * 24 * 60 * 60 * 1000), endTime: String(now + 180 * 24 * 60 * 60 * 1000),
    });
    try {
      const data = await ghl(`/calendars/events?${params}`, '2021-04-15');
      return data.events || [];
    } catch {
      return []; // GHL refuses inactive and personal calendars
    }
  }));
  return lists.flat().filter((e) => {
    const status = String(e.appointmentStatus || e.appoinmentStatus || '').toLowerCase();
    return !e.deleted && !SKIP.has(status) && now - new Date(e.dateAdded).getTime() <= LOOK_BACK_MS;
  });
}

// The longest answered, recorded WAVV call with this contact around the booking.
async function bookingCall(event) {
  const booked = new Date(event.dateAdded).getTime();
  const matches = [];
  let cursor = null;
  for (let page = 0; page < 30; page += 1) {
    const params = new URLSearchParams({
      startedAfter: new Date(booked - CALL_BEFORE_MS).toISOString(),
      startedBefore: new Date(booked + CALL_AFTER_MS).toISOString(),
      limit: '200',
    });
    if (cursor) params.set('cursor', cursor);
    const data = await wavv(`/calls?${params}`);
    matches.push(...(data.data || []).filter((c) => c.contactId === event.contactId));
    if (!data.nextCursor || data.nextCursor === cursor) break;
    cursor = data.nextCursor;
  }
  const recorded = matches.filter((c) => c.recorded).sort((a, b) => (b.seconds || 0) - (a.seconds || 0));
  const longest = [...matches].sort((a, b) => (b.seconds || 0) - (a.seconds || 0));
  return { recorded: recorded[0] || null, any: longest[0] || null };
}

const central = (iso) => new Date(iso).toLocaleString('en-US', {
  timeZone: 'America/Chicago', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
});
const length = (s) => `${Math.floor((s || 0) / 60)}:${String((s || 0) % 60).padStart(2, '0')}`;

async function post(event, caller, call, contact) {
  // The name typed at booking (the appointment title) is who Nate will meet; the
  // cold-list contact can carry another household member's name.
  const title = String(event.title || '').replace(/^.*?\s-\s(?=\S)/, '').trim();
  const name = (title && !/\{\{/.test(title) ? title : '')
    || [contact.firstName, contact.lastName].filter(Boolean).join(' ') || 'Homeowner';
  const lines = [
    `**New booking by ${caller.name.split(' ')[0]}**: ${name}${contact.city ? `, ${contact.city}` : ''}`,
    `Appointment: ${central(event.startTime)} CT`,
  ];
  const street = String(event.address || '').trim()
    || [contact.address1, [contact.city, contact.state].filter(Boolean).join(', '), contact.postalCode].filter(Boolean).join(', ');
  if (street) lines.push(`Address: ${street}`);
  if (call) lines.push(`Call: ${central(call.startedAt)} CT, ${length(call.seconds)}, result: ${call.disposition || 'none picked'}`);
  if (call?.summary) lines.push(`> ${String(call.summary).replace(/\s+/g, ' ').slice(0, 900)}`);
  if (!call?.recorded) lines.push('_No recording found for this call._');

  const form = new FormData();
  form.append('payload_json', JSON.stringify({ content: lines.join('\n').slice(0, 1900), allowed_mentions: { parse: [] } }));
  if (call?.recorded) {
    const { url } = await wavv(`/calls/${encodeURIComponent(call.id)}/recording`);
    const audio = await fetch(url, { signal: AbortSignal.timeout(60000) });
    if (audio.ok) {
      const bytes = await audio.arrayBuffer();
      if (bytes.byteLength <= MAX_FILE_BYTES) {
        const file = `${caller.key}-${name.replace(/[^A-Za-z0-9]+/g, '-')}-${call.startedAt.slice(0, 10)}.mp3`;
        form.append('files[0]', new Blob([bytes], { type: 'audio/mpeg' }), file);
      }
    }
  }
  const res = await fetch(process.env.DISCORD_RECORDINGS_WEBHOOK_URL, { method: 'POST', body: form, signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`discord ${res.status}`);
}

export async function postBookedRecordings({ now = Date.now(), dryRun = false } = {}) {
  if (!process.env.DISCORD_RECORDINGS_WEBHOOK_URL && !dryRun) return { ok: false, reason: 'no webhook' };
  const bookings = await newBookings(now);
  if (!bookings.length) return { ok: true, posted: 0, waiting: 0 };
  // The database is only touched when there is a recent booking to check.
  const done = new Set((await q('SELECT appointment_id FROM team_discord_posts WHERE appointment_id = ANY($1)', [bookings.map((b) => b.id)]))
    .map((r) => r.appointment_id));
  let posted = 0; let waiting = 0; const report = [];
  for (const event of bookings) {
    if (done.has(event.id)) continue;
    const caller = callerFor(event.calendarId);
    if (!caller) continue;
    const { recorded, any } = await bookingCall(event);
    const old = now - new Date(event.dateAdded).getTime() > WAIT_FOR_RECORDING_MS;
    if (!recorded && !old) { waiting += 1; continue; } // WAVV may still be saving it
    const call = recorded || any;
    if (dryRun) { report.push({ appointment: event.id, caller: caller.key, call: call?.id || null, recorded: Boolean(recorded) }); continue; }
    const contact = (await ghl(`/contacts/${encodeURIComponent(event.contactId)}`, '2021-07-28')).contact || {};
    await post(event, caller, call, contact);
    await q('INSERT INTO team_discord_posts (appointment_id, call_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [event.id, call?.id || null]);
    posted += 1;
  }
  return { ok: true, posted, waiting, report };
}
