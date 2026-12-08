import { q } from '../../../../lib/team/db';
import { changePassword, currentUser, endAllSessions, endSession, failure, hashPassword, json, logAdminAction, login, safeEqual, sameOrigin, startSession, stopActing } from '../../../../lib/team/auth';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
  try {
    const body = await request.json().catch(() => ({}));
    if (body.action === 'login') {
      const result = await login(body.username, body.password);
      return json(result, result.error ? 401 : 200);
    }
    if (body.action === 'logout') {
      await endSession();
      return json({ ok: true });
    }
    if (body.action === 'stop-acting') {
      const user = await currentUser();
      if (user?.actor) await logAdminAction(user.actor.id, user.id, 'stop-acting');
      await stopActing();
      return json({ ok: true });
    }
    if (body.action === 'self-reset') {
      // A caller picks a new password on the spot with the team code an admin gave them.
      const username = String(body.username || '').trim().toLowerCase();
      const wrong = () => json({ error: 'Username or team code is wrong.' }, 403);
      const setting = await q(`SELECT value FROM team_settings WHERE key='team_code'`);
      const teamCode = setting[0]?.value;
      if (!teamCode) return json({ error: 'No team code is set yet. Leave the team code empty to ask Brandon or Nate instead.' }, 400);
      if (!/^[a-z0-9._-]{3,30}$/.test(username)) return wrong();
      const rows = await q('SELECT id, role, failed_logins, locked_until FROM team_users WHERE username=$1 AND active', [username]);
      const person = rows[0];
      if (!person) return wrong();
      if (person.locked_until && new Date(person.locked_until) > new Date()) return json({ error: 'Too many tries. Wait 15 minutes and try again.' }, 429);
      if (!safeEqual(String(body.code || '').trim().toLowerCase(), teamCode.toLowerCase())) {
        const fails = person.failed_logins + 1;
        const lock = fails >= 5 ? new Date(Date.now() + 15 * 60000).toISOString() : null;
        await q('UPDATE team_users SET failed_logins=$1, locked_until=$2 WHERE id=$3', [lock ? 0 : fails, lock, person.id]);
        return wrong();
      }
      if (person.role === 'admin') return json({ error: 'Admins use "Admin and locked out?" with the setup code.' }, 403);
      if (String(body.password || '').length < 6) return json({ error: 'Use at least 6 characters.' }, 400);
      await q('UPDATE team_users SET password_hash=$1, must_change=false, failed_logins=0, locked_until=NULL WHERE id=$2', [await hashPassword(String(body.password)), person.id]);
      await endAllSessions(person.id);
      await q(`UPDATE team_reset_requests SET status='done' WHERE user_id=$1 AND status='open'`, [person.id]);
      await logAdminAction(person.id, person.id, 'self-reset-password');
      await startSession(person.id);
      return json({ ok: true });
    }
    if (body.action === 'forgot') {
      // Same answer whether or not the username exists, so it can't be used to guess logins.
      const username = String(body.username || '').trim().toLowerCase();
      if (/^[a-z0-9._-]{3,30}$/.test(username)) {
        await q(`INSERT INTO team_reset_requests (user_id)
                 SELECT id FROM team_users WHERE username=$1 AND active
                 ON CONFLICT (user_id) WHERE status='open' DO NOTHING`, [username]);
      }
      return json({ ok: true });
    }
    if (body.action === 'change-password') {
      const user = await currentUser();
      if (!user) return json({ error: 'Please log in.' }, 401);
      if (user.actor) return json({ error: 'Go back to your own login to change a password.' }, 403);
      const result = await changePassword(user, body.current, body.next);
      return json(result, result.error ? 400 : 200);
    }
    if (body.action === 'recover') {
      // Way back in when every admin is locked out: an admin sets a new password with the setup code.
      const code = process.env.TEAM_SETUP_CODE;
      const username = String(body.username || '').trim().toLowerCase();
      const wrong = () => json({ error: 'Setup code or username is wrong.' }, 403);
      if (!code) return wrong();
      // Forgive a pasted 'TEAM_SETUP_CODE=' prefix, quotes and spaces.
      const given = String(body.code || '').trim().replace(/^TEAM_SETUP_CODE=/, '').replace(/^["']|["']$/g, '').trim();
      const rows = /^[a-z0-9._-]{3,30}$/.test(username)
        ? await q(`SELECT id, failed_logins, locked_until FROM team_users WHERE username=$1 AND active AND role='admin'`, [username]) : [];
      const admin = rows[0];
      if (admin?.locked_until && new Date(admin.locked_until) > new Date()) return json({ error: 'Too many tries. Wait 15 minutes and try again.' }, 429);
      if (!safeEqual(given, code)) {
        if (admin) {
          const fails = admin.failed_logins + 1;
          const lock = fails >= 5 ? new Date(Date.now() + 15 * 60000).toISOString() : null;
          await q('UPDATE team_users SET failed_logins=$1, locked_until=$2 WHERE id=$3', [lock ? 0 : fails, lock, admin.id]);
        }
        return wrong();
      }
      if (!admin) {
        // The code is right, so it is safe to say which usernames are admins.
        const admins = await q(`SELECT username FROM team_users WHERE active AND role='admin' ORDER BY username`);
        return json({ error: `The code is right, but that is not an admin username. Use one of these: ${admins.map((u) => u.username).join(', ')}` }, 404);
      }
      if (String(body.password || '').length < 6) return json({ error: 'Use at least 6 characters.' }, 400);
      await q('UPDATE team_users SET password_hash=$1, must_change=false, failed_logins=0, locked_until=NULL WHERE id=$2', [await hashPassword(String(body.password)), admin.id]);
      await endAllSessions(admin.id);
      await q(`UPDATE team_reset_requests SET status='done' WHERE user_id=$1 AND status='open'`, [admin.id]);
      await logAdminAction(admin.id, admin.id, 'recover-password');
      await startSession(admin.id);
      return json({ ok: true });
    }
    if (body.action === 'setup') {
      const code = process.env.TEAM_SETUP_CODE;
      const name = String(body.name || '').trim().slice(0, 80);
      const username = String(body.username || '').trim().toLowerCase();
      if (!code || !safeEqual(body.code || '', code)) return json({ error: 'Setup code is wrong.' }, 403);
      if (!name || !/^[a-z0-9._-]{3,30}$/.test(username)) return json({ error: 'Enter a name and a simple username.' }, 400);
      if (String(body.password || '').length < 6) return json({ error: 'Use at least 6 characters.' }, 400);
      const hash = await hashPassword(String(body.password));
      const rows = await q(
        `INSERT INTO team_users (name, username, role, password_hash, must_change)
         SELECT $1,$2,'admin',$3,false WHERE NOT EXISTS (SELECT 1 FROM team_users) RETURNING id`, [name, username, hash]);
      if (!rows[0]) return json({ error: 'Setup is already done.' }, 409);
      await startSession(rows[0].id);
      return json({ ok: true });
    }
    return json({ error: 'Unknown action.' }, 400);
  } catch (err) {
    return failure(err);
  }
}
