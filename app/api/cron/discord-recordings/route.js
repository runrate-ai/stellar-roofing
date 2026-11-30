import { NextResponse } from 'next/server';
import { postBookedRecordings } from '../../../../lib/team/recordings';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

// Run by the Vercel schedule in vercel.json every 15 minutes. It only posts new
// bookings once each, so an extra run does no harm, and it returns counts only.
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  const fromScheduler = (request.headers.get('user-agent') || '').includes('vercel-cron');
  const withSecret = secret && request.headers.get('authorization') === `Bearer ${secret}`;
  if (!fromScheduler && !withSecret) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  try {
    const result = await postBookedRecordings();
    return NextResponse.json({ ok: result.ok, posted: result.posted || 0, waiting: result.waiting || 0 });
  } catch (err) {
    console.error('discord-recordings', err?.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
