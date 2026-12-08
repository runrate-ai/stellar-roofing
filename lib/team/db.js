import { mkdirSync } from 'fs';
import path from 'path';

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS team_users (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    username text NOT NULL UNIQUE,
    role text NOT NULL CHECK (role IN ('admin','caller')),
    password_hash text NOT NULL,
    must_change boolean NOT NULL DEFAULT true,
    active boolean NOT NULL DEFAULT true,
    ghl_user_id text,
    caller_numbers text NOT NULL DEFAULT '',
    hourly_rate numeric(8,2),
    failed_logins integer NOT NULL DEFAULT 0,
    locked_until timestamptz,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS team_sessions (
    token_hash text PRIMARY KEY,
    user_id uuid NOT NULL REFERENCES team_users(id),
    expires_at timestamptz NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS team_shifts (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES team_users(id),
    clock_in timestamptz NOT NULL,
    clock_out timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    CHECK (clock_out IS NULL OR clock_out > clock_in)
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS team_one_open_shift ON team_shifts (user_id) WHERE clock_out IS NULL`,
  `CREATE INDEX IF NOT EXISTS team_shifts_time ON team_shifts (clock_in)`,
  `CREATE TABLE IF NOT EXISTS team_breaks (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id uuid NOT NULL REFERENCES team_shifts(id),
    start_at timestamptz NOT NULL DEFAULT now(),
    end_at timestamptz
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS team_one_open_break ON team_breaks (shift_id) WHERE end_at IS NULL`,
  `CREATE TABLE IF NOT EXISTS team_edits (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id uuid NOT NULL REFERENCES team_shifts(id),
    editor_id uuid NOT NULL REFERENCES team_users(id),
    reason text NOT NULL,
    before_value jsonb,
    after_value jsonb NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS team_fix_requests (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES team_users(id),
    work_day date NOT NULL,
    note text NOT NULL,
    status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','done')),
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  // Call facts only (business number, time, length). No customer data.
  `CREATE TABLE IF NOT EXISTS team_calls (
    id text PRIMARY KEY,
    source text NOT NULL CHECK (source IN ('ghl','wavv')),
    at timestamptz NOT NULL,
    user_id text,
    from_number text NOT NULL DEFAULT '',
    answered boolean NOT NULL DEFAULT false,
    duration integer NOT NULL DEFAULT 0,
    logged_by_wavv boolean NOT NULL DEFAULT false
  )`,
  `CREATE INDEX IF NOT EXISTS team_calls_time ON team_calls (at)`,
  `CREATE TABLE IF NOT EXISTS team_call_sync (
    source text PRIMARY KEY CHECK (source IN ('ghl','wavv')),
    covered_from timestamptz NOT NULL,
    covered_to timestamptz NOT NULL,
    synced_at timestamptz NOT NULL
  )`,
  // The result the caller picked (WAVV disposition). Adding it re-reads saved
  // calls once so older rows get their result and any late GHL records.
  `ALTER TABLE team_calls ADD COLUMN IF NOT EXISTS result text`,
  `DELETE FROM team_call_sync`,
];

// Added later. Kept apart so adding them does not re-read every saved call.
const UPGRADES = [
  // An admin can act as a caller from their own login; the session remembers who.
  `ALTER TABLE team_sessions ADD COLUMN IF NOT EXISTS acting_as uuid REFERENCES team_users(id)`,
  // Everything an admin does while acting as someone is recorded here.
  `CREATE TABLE IF NOT EXISTS team_admin_actions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id uuid NOT NULL REFERENCES team_users(id),
    user_id uuid NOT NULL REFERENCES team_users(id),
    action text NOT NULL,
    detail text,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
];

// Paid hours an admin set by hand for a day, used instead of the clocked hours.
const DAY_HOURS = [
  `CREATE TABLE IF NOT EXISTS team_day_hours (
    user_id uuid NOT NULL REFERENCES team_users(id),
    work_day date NOT NULL,
    paid_seconds integer NOT NULL CHECK (paid_seconds >= 0 AND paid_seconds <= 86400),
    reason text NOT NULL,
    editor_id uuid NOT NULL REFERENCES team_users(id),
    updated_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, work_day)
  )`,
  // First day someone worked; days before it stay off their timesheet.
  `ALTER TABLE team_users ADD COLUMN IF NOT EXISTS start_date date`,
];

// Lunch and short breaks are both kept off the clock, but recorded apart.
const BREAK_KINDS = [
  `ALTER TABLE team_breaks ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'break'`,
];

// One owner (Nate). Other admins have the same access but cannot remove the
// owner's admin access or turn the owner's login off.
const OWNER = [
  `ALTER TABLE team_users ADD COLUMN IF NOT EXISTS is_owner boolean NOT NULL DEFAULT false`,
];

// "Forgot password?" requests. Admins see them and reset the password.
const RESET_REQUESTS = [
  `CREATE TABLE IF NOT EXISTS team_reset_requests (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES team_users(id),
    status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','done')),
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS team_one_open_reset ON team_reset_requests (user_id) WHERE status='open'`,
];

// Which weekday each person is paid (0 = Sunday ... 6 = Saturday).
const PAY_DAY = [
  `ALTER TABLE team_users ADD COLUMN IF NOT EXISTS pay_day smallint CHECK (pay_day BETWEEN 0 AND 6)`,
];

// Booked appointments already posted to Discord with their call recording.
const DISCORD_POSTS = [
  `CREATE TABLE IF NOT EXISTS team_discord_posts (
    appointment_id text PRIMARY KEY,
    call_id text,
    posted_at timestamptz NOT NULL DEFAULT now()
  )`,
];

// Each time an admin marks a caller as paid: the days it covers and the amount
// at that moment. Undo sets voided_at instead of deleting the row.
const PAYMENTS = [
  `CREATE TABLE IF NOT EXISTS team_payments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES team_users(id),
    period_from date NOT NULL,
    period_to date NOT NULL,
    payday date NOT NULL,
    seconds integer NOT NULL,
    hourly_rate numeric,
    amount numeric,
    note text,
    paid_by uuid REFERENCES team_users(id),
    paid_at timestamptz NOT NULL DEFAULT now(),
    voided_by uuid REFERENCES team_users(id),
    voided_at timestamptz
  )`,
  `CREATE INDEX IF NOT EXISTS team_payments_user ON team_payments (user_id, period_to)`,
];

// The days and hours each payment covered, saved with it for the pay history.
const PAYMENT_DAYS = [
  `ALTER TABLE team_payments ADD COLUMN IF NOT EXISTS days jsonb`,
];

// Days paid before pay was tracked here (or outside it): on or before this date count as paid.
const PAID_THROUGH = [
  `ALTER TABLE team_users ADD COLUMN IF NOT EXISTS paid_through date`,
];

// Small key/value settings, e.g. the team code callers use to reset their own password.
const SETTINGS = [
  `CREATE TABLE IF NOT EXISTS team_settings (key text PRIMARY KEY, value text NOT NULL)`,
];

async function connect() {
  // TEAM_DATABASE_URL (Supabase) wins over the older Neon DATABASE_URL.
  const url = process.env.TEAM_DATABASE_URL || process.env.DATABASE_URL;
  let run;
  if (url && /neon\.tech/.test(url)) {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(url);
    run = (text, params = []) => sql.query(text, params);
  } else if (url) {
    // Any other Postgres (Supabase). Use its pooled connection string.
    const { Pool } = (await import('pg')).default || (await import('pg'));
    const clean = url.replace(/[?&]sslmode=[^&]*/g, '').replace(/\?$/, '');
    const local = /localhost|127\.0\.0\.1/.test(clean);
    const pool = new Pool({
      connectionString: clean,
      ssl: local ? false : { rejectUnauthorized: false },
      max: 3,
      idleTimeoutMillis: 10000,
    });
    run = async (text, params = []) => (await pool.query(text, params)).rows;
  } else if (process.env.NODE_ENV !== 'production') {
    // Local development only: an embedded Postgres kept in an ignored folder.
    const { PGlite } = await import(/* webpackIgnore: true */ '@electric-sql/pglite');
    const dir = path.join(process.cwd(), 'node_modules/.cache/team-dev-db');
    mkdirSync(dir, { recursive: true });
    const db = new PGlite(dir);
    await db.waitReady;
    run = async (text, params = []) => (await db.query(text, params)).rows;
  } else {
    throw new Error('TEAM_DB_NOT_CONNECTED');
  }
  // The newest column exists once the schema is in place, so normal starts skip
  // the setup statements and logins stay quick.
  const has = (table, column) => `EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='${table}' AND column_name='${column}')`;
  const ready = (await run(`SELECT ${has('team_calls', 'result')} AS base, ${has('team_sessions', 'acting_as')} AS upgraded, ${has('team_users', 'start_date')} AS day_hours, ${has('team_breaks', 'kind')} AS break_kinds, ${has('team_users', 'is_owner')} AS owner, ${has('team_reset_requests', 'status')} AS reset_requests, ${has('team_users', 'pay_day')} AS pay_day, ${has('team_discord_posts', 'call_id')} AS discord_posts, ${has('team_payments', 'voided_at')} AS payments, ${has('team_payments', 'days')} AS payment_days, ${has('team_users', 'paid_through')} AS paid_through, ${has('team_settings', 'key')} AS settings`))[0] || {};
  if (!ready.base) for (const statement of SCHEMA) await run(statement);
  if (!ready.upgraded) for (const statement of UPGRADES) await run(statement);
  if (!ready.day_hours) for (const statement of DAY_HOURS) await run(statement);
  if (!ready.break_kinds) for (const statement of BREAK_KINDS) await run(statement);
  if (!ready.owner) for (const statement of OWNER) await run(statement);
  if (!ready.reset_requests) for (const statement of RESET_REQUESTS) await run(statement);
  if (!ready.pay_day) for (const statement of PAY_DAY) await run(statement);
  if (!ready.discord_posts) for (const statement of DISCORD_POSTS) await run(statement);
  if (!ready.payments) for (const statement of PAYMENTS) await run(statement);
  if (!ready.payment_days) for (const statement of PAYMENT_DAYS) await run(statement);
  if (!ready.paid_through) for (const statement of PAID_THROUGH) await run(statement);
  if (!ready.settings) for (const statement of SETTINGS) await run(statement);
  return run;
}

export async function q(text, params = []) {
  if (!globalThis.__stellarTeamDb) {
    globalThis.__stellarTeamDb = connect().catch((err) => {
      globalThis.__stellarTeamDb = null;
      throw err;
    });
  }
  const run = await globalThis.__stellarTeamDb;
  return run(text, params);
}
