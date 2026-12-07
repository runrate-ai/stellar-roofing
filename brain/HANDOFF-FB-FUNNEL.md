# Handoff: dedicated funnel for Facebook leads

Written 2026-12-07 for a new session. Read `CLAUDE.md` and `brain/NOW.md` first, as always.

## The problem (Brandon, 2026-12-07)
Facebook leads are "trash and not even in our area". Every live lead ad uses a Meta **instant form** (Form 10, `3284193925099228`), which fills in from the person's Facebook profile. So people tap through without meaning it, and the address isn't checked. Brandon wants a **dedicated ClickFunnels-style funnel**: the ad sends people to a landing page on our own site, they qualify themselves, and only real local homeowners become leads.

## What to build (agree the details with Brandon before coding)
A new funnel page for Facebook traffic at `get.thestellarroofing.com/<new-slug>`, built on the existing system:
- **Routing:** `middleware.js` rewrites `get.thestellarroofing.com/*` to `/lp/<slug>`. Pages live in `app/lp/[slug]/page.js`, with `thank-you`.
- **Copy and offers:** `lib/funnels.js`. Existing slugs are `nashville-roofing`, `roof-replacement`, `roof-repair` and `storm-damage`; add a new one rather than changing these.
- **Form:** `components/funnel/FunnelForm.jsx`, a native 3-step form with the street address required. Leads post to `app/api/funnel-lead/route.js`, which upserts the GHL contact and adds tags.
- **On the page already:** a booking embed, tracking (`components/funnel/tracking.js`, Meta Pixel, PostHog) and the thank-you pages.

Ideas to filter out bad leads (Claude's suggestions; Brandon picks):
1. **Service-area check first.** Ask for the ZIP before anything else and only continue for Middle TN ZIPs. Out-of-area visitors get a polite "we don't serve your area yet" and are **not** sent to GHL, or are tagged `out-of-area`.
2. **Qualifying questions:** owns the home (yes/no), roof age, what they need (replacement, repair, storm, not sure), timeline. Renters get filtered out.
3. **Phone confirmed by text code, or at least a valid US number.** Check with Brandon first; it adds friction and cost.
4. **Real street address** (already required) with autocomplete, so made-up addresses are rare.
5. **Book on the calendar right after the form**, using the embed already there, so committed people book on the spot.
6. **Tag every lead** `fb-funnel-lead` plus `qualified` or `out-of-area`, so we can measure lead quality against the instant-form leads.

Then the Meta side, separately and only at Brandon's go:
- **New ad set:** Website / Leads objective, optimizing for the funnel's pixel Lead event, not an instant form.
- **Pixel:** the Lead event should fire only for **qualified** leads, so Meta learns from good leads.
- **Running costs:** the Christmas campaign and others are already live; ask before adding spend.

## Facts and rules that apply
- **Area:** Nashville / Middle Tennessee only, never Boise. Phone **(629) 356-4290**.
- **Offers:** only confirmed claims (see `CLAUDE.md`).
  - **Price match:** match plus beat by $250, and only on a true apples-to-apples written quote.
  - **Retail-only extras:** free gutters and the Dog Oasis day apply to retail replacements only.
  - **Christmas offer:** $1,000 off plus a free 55" 4K TV with a qualifying replacement, ending 12/31/2026. Terms are still open.
  - **Financing:** "financing options" only, never rates or terms.
- **No invented content:** no invented reviews, stats or response times.
- **Test leads:** fake number 615-555-0142, tag `test`. Never submit a test while a deploy is in flight.
- **Publishing:** push to `main` (production) only when Brandon says so. Docs-only pushes of `brain/` are fine.
- **Working with Brandon:** one step at a time, plain language, values he pastes in their own code block, and say what was and wasn't verified.
- **Meta account:** Stellar Roofing and Restorations `1324812369421225` (not "Account 2"). Pixel/dataset `1621301542805399`. GHL workflow `1.1 Lead Form sms` handles instant-form leads today; web funnel leads come in through `/api/funnel-lead`.
- **If a local command hangs:** iCloud offloads files. Fix with `rm -rf node_modules .next && npm ci`.

## Done looks like
1. Brandon has approved the questions, the filter rules and the copy.
2. The page works locally on desktop and phone: an in-area test lead reaches GHL with the right tags (test number, tagged `test`), and an out-of-area ZIP is stopped.
3. It's live after Brandon says "publish", with the Lead event checked in Meta.
4. Optionally, at Brandon's go, a Meta ad set points to it.
5. `brain/NOW.md` and `brain/LOG.md` are updated.

## Worth checking first
Pull the last 30 days of `fb lead` contacts from GHL. Print only dates, cities/ZIPs, tags and sources, never names or phones. Count how many are outside Middle TN, so we have a "before" number to beat.
