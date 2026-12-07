# Stellar Roofing: Running To-Do List

The one list for PPC, SEO, and website work, **in priority order**. Work top to bottom. Mark items ✅ with the date as they're done and move them to Done.

Brandon's own action items are also GHL tasks (with due dates), on the internal contact **"Stellar Game Plan (internal)"**, assigned to Brandon.

**Last updated:** 2026-12-07

Reference files: [PPC-LAUNCH.md](PPC-LAUNCH.md) · [PPC-AUDIT.md](PPC-AUDIT.md) · [CONTENT-PLAN.md](CONTENT-PLAN.md) · [LOCAL-SEO-AUDIT.md](LOCAL-SEO-AUDIT.md) · [LINK-PROSPECTS.md](LINK-PROSPECTS.md) · [KEYWORD-AUDIT.md](KEYWORD-AUDIT.md) · [BLOG_CONFIG.md](BLOG_CONFIG.md) · [TOMORROW.md](TOMORROW.md) (original funnel launch notes)

> **Where we left off, and what's next, lives in [brain/NOW.md](brain/NOW.md).** This file is the full list.

## 🎄 Christmas Facebook funnel (live 2026-12-07; details in brain/NOW.md, top two items)

Done 2026-12-07:
- [x] Funnel page live: `https://get.thestellarroofing.com/christmas` (code commit `51c164b`): ZIP and homeowner qualifying, stop screens, 10-minute visitor timer, 10 TVs / 7 left.
- [x] GHL workflows published and tested: `1.5` (text Nate + card at Website Funnel Lead) and `1.5b` (booked -> Appointment Booked).
- [x] Meta: funnel campaign `52562477831501` live at $150/day (5 top Christmas ads to the funnel); Christmas instant-form campaign cut to $50/day; 5 funnel audiences created.
- [x] CAPI: fallback branch "Funnel lead, no click ID" added to CAPI - Appointment Booked and CAPI - Closed Won; test booking sent Schedule to Meta.
- [x] Lead (browser + server), QualifyZipPass and Schedule confirmed in Meta's dataset stats.
- [x] Booking confirmation message on all 4 calendars now says (629) 356-4290.
- [x] Stray draft ad set in the Dec 3 Christmas campaign discarded (Brandon).

Open:
- [ ] Next session: funnel ads out of review? First real `fb-funnel-lead` contacts, in area vs not, cost per qualified lead, bookings.
- [ ] Closed Won (Purchase) fallback branch not run yet (needs a funnel deal marked Won).
- [ ] Brandon: delete the test contact's "website funnel" card and the "brandon test appt" booking; ask Nate if he got the two test texts (10:36 and 11:10 AM CT, Dec 7).
- [ ] Brandon: workflows 1.4, 1.4a, 1.4b show Draft (notes from Nov 17 say published). Intended?
- [ ] Brandon/Nate: qualifying terms for the TV and $1,000 off; gutters "cannot be combined" line vs this page; is `project-01.jpg` a real Stellar job?
- [ ] Update `tvsLeft` in `lib/funnels.js` by hand as TVs go.
- [ ] After Dec 31: take the page down, pause the funnel campaign, remove the Christmas FAQ from the GHL knowledge base.
- [ ] Find where (615) 660-2343 comes from in GHL (the `{{contactMethod}}` value) and fix it at the source.

## ▶ Due by Wed 2026-12-02 (48 hours, added 2026-11-30)

**A. Automated follow-ups for the callers' bookings** (Krystle and Juan Carlos's calendars)

| # | Step | Who |
|---|---|---|
| A1 | Pick the messages and timing: confirmation right after booking, reminder the day before, reminder the morning of, no-show text, follow-up after the inspection | Brandon (Claude drafts the texts) |
| A2 | List every workflow that already fires on a booking (the "Hi …, it's Nate" confirmation, No-Show: Disposition, 2.5 booked tag, CAPI) so nobody gets two texts | Claude |
| A3 | Build one workflow for the two caller calendars: texts from (629) 356-4290, Mon-Sat quiet hours, stops if cancelled or rescheduled, skips DND | Claude |
| A4 | Test with the test contact, then Brandon publishes | Claude, then Brandon |

**B. Lock down what the callers can see and do**

| # | Step | Who |
|---|---|---|
| B1 | List what Krystle and Juan Carlos can access today in GHL (Juan has bulk actions, which includes export and delete) | Claude |
| B2 | Goal (Brandon): each caller sees **only their own list, leads and appointments**, plus only the tabs needed for that (likely Contacts, Conversations, Calendars, Opportunities, WAVV). Everything else hidden: settings, automations, marketing, payments, reporting, sites, other people's contacts, export and delete. Claude lists the exact tabs and switches for Brandon to OK | Claude, Brandon OKs |
| B3 | Apply it in GHL (Settings > Team > each user), including calendar access to their own calendar only | Claude |
| B4 | SaaSSuite: confirm which app this is and its user roles, then apply the same limits | Brandon + Claude |
| B5 | WAVV: Juan Carlos is Manager (team settings access); move back to Agent if his dialer still works | Brandon + Claude |
| B6 | Log in as each caller and confirm they see only their own things (Claude does not log in as users) | Brandon |
| C1 | **Walkthroughs for the callers** after A and B are done: screenshot guides (like `Callers - How to book an appointment.png`) and/or short screen recordings (GIF from the browser, or an MP4 with captions/voice). Record from a caller-level login so they see their own screens: Brandon signs in as a caller or test user in the browser, Claude records | Claude, Brandon signs in |

## ▶ Callers and bookings (added 2026-11-30)

| # | Task | Who | Urgency |
|---|---|---|---|
| 1 | Give Juan Carlos his own booking link (`https://api.leadconnectorhq.com/widget/booking/t9KNhArH3PxkfUXlUycw`) or have him book inside GHL; never the main calendar's link (it saves +52 numbers) | Brandon | **Now** |
| 2 | Send both callers `Desktop/Callers - How to book an appointment.png`; tell them to leave email blank instead of typing made-up emails | Brandon | **Now** |
| 3 | Call/text Juan's Dec 1 and Dec 3 homeowners: their confirmation texts never arrived (+52 problem) | Brandon/Nate | **Today** |
| 4 | Check Krystle's next WAVV calls are recorded (0 of 1,903 recorded through Nov 30 noon); first Discord post with audio confirms it | Claude | Next session |
| 5 | Share the appointments sheet with Nate (and callers if wanted) | Brandon | Soon |
| 6 | ✅ 2026-11-30 Appointments sheet + workflow 3.5 live; Discord booked-call recordings live; Krystle's Madison-area list (7,102) on her board; +52 bookings fixed and 7 duplicates deleted; Krystle's Nov 30 duplicate booking cancelled | Done | |

## ▶ Next up (added 2026-10-14, with urgency and time)

| # | Task | Who | Urgency | Time |
|---|---|---|---|---|
| 1 | ✅ 2026-10-14 Run the updated `add-negatives.js` (60 terms; do NOT add "metal"; max CPC $12). | Brandon | **Do today** (money leaking) | 5 min |
| 2 | Confirm the 4 Google reviews are from real customers; set up the same-day review request (text + direct link) | Brandon | **Do today** | 10 min |
| 3 | Business Profile: upload real job photos (9 now, rivals 25–92), fill in Services, add only true extra categories | Brandon | This week | 15–20 min |
| 4 | Build the GHL new-lead alert (Claude re-gives the steps) | Brandon | This week (nobody is told when a lead arrives) | 10 min |
| 5 | ✅ 2026-10-14 Promo video on /nashville and funnels (YouTube unlisted, click-to-play, plays tracked) + Stellar Puppy Promise copy | Done | | |
| 6 | Google Ads: turn off Auto-apply recommendations and Automatically created assets | Brandon | This week | 5 min |
| 7 | PostHog funnel report: do ad visitors start the form? | Claude | This week | 20 min |
| 8 | Point the Business Profile link at `/goodlettsville` and request indexing for it (home page moved there 2026-10-21); Claude rechecks storm-damage, Franklin, Brentwood on Oct 23 | Brandon, then Claude | Oct 23 | 10 min |
| 9 | GHL calendar cleanup (rename, Central time, notifications, booking rules) | Brandon | Soon | 10 min |
| 10 | ~~Local Services Ads~~ Decided NO 2026-10-16 | | | |
| 11 | Delete the 3 `test`-tagged GHL contacts | Brandon | Low | 3 min |
| 12 | Instagram bio link with UTM so IG leads are labeled | Brandon | Low | 2 min |

## ▶ Local ranking plan (added 2026-10-16): get into the Goodlettsville map pack

Goal: top 3 for "roofing company" and "roof repair" around Goodlettsville, then widen. Rivals: National Roof Co (96 reviews), Cannons (64), WCM (61). Google PPC is paused; Meta ads launch soon. Timeline numbers are estimates, not guarantees. Depends on jobs per month (ask Nate).

| When | Milestone | Check |
|---|---|---|
| Weeks 1–2 (by ~Oct 30) | Review requests on every finished job; 20+ real photos on the profile; Services list; true extra categories; Yelp, BBB, Thumbtack, Nextdoor, Apple, Bing claimed via GHL Listings with logo + site link; Goodlettsville page indexed (request indexing again) and set as the profile link; Dog Oasis link ask; rank tracker + grid baseline | Profile completeness equals rivals |
| Month 1 (by ~Nov 15) | 10–15 reviews; weekly real-job photo posts; city pages link to service pages | Grid shows Stellar at more points |
| Months 2–3 (Dec–Jan) | 25–30 reviews; 3–5 local links (chamber, Little League, Habitat, Dog Oasis) | **Top 3 at the storefront** |
| Months 4–6 (Feb–Apr) | 40–60 reviews; cost and service content | Competitive with Cannons and WCM across Goodlettsville; city pages on page 1 for low-competition terms |
| Months 9–12+ | Keep going | Nashville head terms and downtown stay a long shot vs Don Kennedy |

**Open items:** Goodlettsville page was still "URL is unknown to Google" on 2026-10-16 (Brandon requested indexing ~Oct 8); the storm-damage page has Google picking an unrelated site (747live.bet) as canonical; Franklin page still shows an old crawl.

## 🥇 Priority 1: Google Ads and the funnel (live; now tuning)

Campaign `Search – Nashville Leads (Relaunch)` has been live since 2026-09-29. Current numbers are in [brain/NOW.md](brain/NOW.md). Reference: [PPC-LAUNCH.md](PPC-LAUNCH.md) · [PPC-ADGROUPS.md](PPC-ADGROUPS.md) · [NEGATIVE-KEYWORDS.md](NEGATIVE-KEYWORDS.md) · [PPC-AUDIT.md](PPC-AUDIT.md) · scripts in `ppc-scripts/`.

**Open: decisions (Brandon)**
- [ ] Raise the budget ($45 → $75/day) and max bid ($12 → $15)? Proposed 2026-10-05.
- [x] Local Services Ads: decided NO (2026-10-16).

**Open: Brandon, in GHL**
- [ ] Build the new-lead alert workflow (triggers: tag `ppc-lead`, tag `website-lead`, appointment booked; actions: email + in-app notification to Nate). The API can't create workflows. Until it exists, check GHL morning and evening.
- [ ] Calendar: rename "Nate Sneed's Personal Calendar" to "Free Roof Inspection"; confirm Central time; turn on booking notifications; set the booking rules.
- [ ] Delete the `test`-tagged contacts.

**Open: Brandon, in Google Ads**
- [ ] Turn off **Auto-apply recommendations** (All campaigns → Recommendations → Auto-apply) and **Automatically created assets** (campaign Settings → More settings; and Admin → Account settings).
- [ ] Mark `generate_lead` as a key event in GA4; link Google Ads ↔ GA4.
- [ ] Later: real job photos as image assets.

**Open: Brandon, in PostHog**
- [ ] Turn on "Filter test accounts"; confirm typed form fields are masked in the first recording with typing.

**Open: Claude**
- [ ] Every 2–3 days through mid-October: read the "Stellar Ads Report" sheet and GHL, update `ppc-scripts/add-negatives.js`, report real people (not conversions). Next: **2026-10-08**.
- [ ] Add the quality-score breakdown to the report script; improve the Roofers ad group's landing page and ad match (quality score 3/10).
- [ ] PostHog funnel report (page view → form start → step 2 → step 3 → lead); watch whether the required address costs completions.
- [ ] After ~15 conversions: switch to Maximize conversions and lower the conversion values from the $1,000 placeholder (form $150–300, phone tap $150, ad call $300).
- [ ] Stop rule: 60+ clicks with no leads or calls → pause and review.
- [ ] Legal: can free gutters or the dog day be offered on insurance-paid replacements in TN? Until confirmed, the offers are retail-only and stay off storm traffic.

**Done**
- [x] 2026-09-28 Funnel rebuilt: native 3-step form into GHL, price match / free gutters / Dog Oasis dog day, Trusty photos; tested live.
- [x] 2026-09-29 New campaign published (Search only, 7 counties, Presence, Maximize clicks, $12 max CPC, $45/day, AI Max off, keyword in the tracking suffix); sitelinks, callouts, call asset, snippet, logo.
- [x] 2026-10-02 All four ad groups live and approved (39 phrase/exact keywords); report sheet scheduled daily; negatives at 182 by 2026-10-05.
- [x] 2026-10-02 Booking calendar on the funnel and main-site thank-you pages; street address required on every form.
- [x] 2026-10-04 PostHog installed; lead API keeps a contact's existing GHL tags.

---

## 🥈 Priority 2: when the GHL number is approved (A2P)

- [ ] Put the **GHL number on the funnel pages only** (not the main site or Business Profile; those stay (629) 277-4249).
- [ ] Switch the Google Ads call asset to the GHL number.
- [ ] Confirm GHL call forwarding → owner's cell.
- [ ] Add texting to the `ppc-lead` workflow: instant text to the lead and a text alert to the owner.
- [ ] Review the wording, then publish **Missed Call Text Back** and **Form Submission → Confirmation**.
- [ ] Publish the review request workflows once the Google review link is set (this feeds Priority 3).

---

## 🥉 Priority 3: local SEO, reviews, and listings

**Stellar team**
- [ ] **Google reviews:** ask every past customer; reply to every review. Goal: 20+ by late November. *(#1 Maps factor; Stellar has 4 as of 2026-10-14, rivals nearby 64–96.)*
- [ ] **Business Profile photos:** 20+ real job photos (9 on 2026-10-14; rivals 25–92), then more after each job.
- [ ] **Claim the core listings yourself** (free, you keep them): Bing Places, Apple Business Connect, Facebook, Yelp, BBB, Nextdoor. Use the exact details block in LINK-PROSPECTS.md.
- [ ] **Decide on GHL Listings (Yext)** for the rest of the directory network. Check the price first. If yes: use (629) 277-4249, the Goodlettsville address, and the `/goodlettsville` URL, **not** the GHL tracking number. Listings may drop off if you cancel.
- [ ] Check that Google approved the Business Profile category and service changes.
- [x] Join the Goodlettsville Chamber ✅ 2026-10-21 (member badge in the Nashville footer). Hendersonville still optional.
- [ ] Email Habitat for Humanity of Sumner County (draft A); ask Goodlettsville Little League about sponsorship.
- [ ] Later: CAI Tennessee and GNAA (draft B); realtor and home inspector partnerships (draft C).

---

## 4️⃣ Priority 4: main website, ranking and converting (Claude)

**Conversion (done 2026-09-28, see Done):** the 3-step form sits right under the hero on every Nashville and Boise page and writes straight into GHL.
- [ ] **Brandon, in GTM:** the "PPC Funnel Lead" Ads tag fires on every `generate_lead`, including website leads (`funnel_ad_group` = "Website"). That's fine: Google only counts it when the visitor came from an ad. In GA4, `generate_lead` becomes the site's lead key event.
- [ ] Add the Trusty project gallery to the service pages.
- [ ] "Meet Nate" section on `/nashville` once a photo is available.

*Accessibility (right after the Ads relaunch; build it in, no overlay widget like UserWay)*
- [ ] Audit the funnel pages first, then the main site (Lighthouse + axe + a keyboard-only pass).
- [ ] Fix what it finds: form labels (incl. the 3-step form's tap buttons), image alt text, color contrast, visible focus outlines, a skip-to-content link, and keyboard traps in the Trusty/Roofle embeds.
- [ ] Add a short accessibility statement page with a contact method.

*Ranking: build order from CONTENT-PLAN.md*
- [ ] Check that Google has indexed the new blog posts and updated pages *(free)*.
- [x] ✅ 2026-09-28 City pages for Hendersonville, Murfreesboro, and Franklin rewritten (Brentwood template, roof repair sections, FAQs, blog links); commercial roofing page upgraded (flat roof repair, process, property managers).
- [x] ✅ 2026-09-28 Clarksville retargeted and Gallatin rewritten; storm damage page (wind damage section, softened unverified stats) and emergency page (24/7, leak repair, tarping, what-to-do steps) upgraded; new Goodlettsville page (added to nav, footer, sitemap).
- [x] ✅ 2026-09-28 Brandon confirmed the Clarksville price table ranges are accurate.
- [x] ✅ 2026-09-28 Owens Corning Duration post live; "Shingles we install: Owens Corning® · GAF" line on the homepage, /nashville, and footer.
- [ ] Blog posts on GAF Timberline HDZ (paused by Brandon) and Owens Corning vs. GAF; update the metal post for "metal roof cost".
- [ ] Blog posts on roof inspection cost, roof leaking / finding a leak, and Class 4 shingles; flashing section on the repair page.
- [ ] Rank tracking for ~25 money keywords (price-check the credits first).
- [ ] Site audit crawl (price-check the credits first).
- [ ] Late October: Search Console near-miss queries (#5–20) → improve those pages.
- [ ] Ongoing: roofing-basics blog cluster, 1–2 a week; commercial content (TPO vs. EPDM, commercial roof types).

---

## ❓ Decisions / answers needed from you

- [ ] **The new GHL phone number** (for Priority 2).
- [ ] **Does Stellar do gutters?** If yes, a gutters page is worth it.
- [x] **Boise:** keep indexed and visible on the homepage (answered 2026-09-28). No Boise office or GBP yet, so the Boise schema has no address.
- [ ] **Boise Business Profile:** set one up when there's a Boise address to verify with.
- [ ] **Roof repair page promises:** can Stellar really deliver "same-week service" and "next day" response? If not, Claude softens them.
- [ ] **Lifetime warranty:** workmanship only, or manufacturer too?
- [ ] **SEO goal and timeframe**, for example "top 3 in Maps around Goodlettsville/Hendersonville in 6 months".
- [ ] OK to turn the `SEO-Strategy` notes file into a folder and move the audit files into it?
- [ ] Owens Corning Preferred: search the OC contractor locator, or ask your supplier for an intro to the OC rep.
- [ ] Does every Trusty project-map pin represent a completed Stellar job?

## 🔧 Quick checks (Stellar team, 2 minutes each)

- [ ] Click the footer map link on the live site and confirm it opens the right Google listing.
- [ ] Look at `/nashville` on a phone and confirm the Trusty map fills its card.

## 🧹 Cleanup (low priority, Claude)

- [ ] Delete the dead `app/services/*` and `app/service-areas/*` route files (301-redirected; never load).
- [ ] Update the old hours in `client-data/client.config.js` (unused, but stale).
- [x] CompanyCam → GHL connection ✅ 2026-10-22 (labels Good/Bad/Manual/Paid drive GHL tags, pipeline and follow-up texts).
- [ ] Nate: enter name, phone, email on every new CompanyCam project; check his GHL user has the 615 cell for Manual alerts.
- [ ] Confirm A2P approval so the follow-up texts deliver.
- [ ] Brandon: delete the CompanyCam project "TEST Bridge - delete me" and the test contact's lost opportunity.
- [ ] Send Nate the cold-call script (`sales-scripts/cold-call-script.md`) for the callers / Tommy.
- [ ] **No-show handling (cold-call appointments):** GHL workflow **No-Show: Disposition** is published (2026-10-22): when any appointment's status changes to No-show, it tags `no-show`, puts the contact in Cold Call Appointments → No-Show, and sends the approved reschedule text from +1 629-356-4290 (Mon–Sat 8–5, stops on reply). It only fires once someone sets the status to No-show in OUR GHL. Still needed: Ryan (Premura) syncs dispositions to the appointment status in our GHL and adds tag `premura`. Safety net ("no disposition and no CompanyCam outcome tag by 9 AM next day = no-show") NOT built: risk of texting "we missed each other" to someone Nate did inspect but hasn't labeled yet. Decide with Brandon before building.
- [ ] Renew the CompanyCam API token before 2027-10-22.
- [ ] Later: long-term nurture campaign (mostly email, occasional SMS) for Bad Lead / Lost leads. Find them by tag `cc-tn-bad-lead` / `cc-id-bad-lead` or opportunity status Lost. Bad Lead currently only stops the short follow-up.
- [ ] Move the project off the iCloud-synced Desktop, for example to `~/Projects`, so builds stop hanging.
- [ ] Revoke GHL Token 1 once the Priority 1 setup is done.

## 🔁 Recurring

- [ ] **~2026-11-26:** re-run the Maps rank grid and the backlink check against the 2026-09-27 baseline (0/9 grid points, 1 real link).
- [ ] **Monthly:** check-in covering leads and cost per lead, reviews, Maps grid, rankings, and Search Console.

---

## ✅ Done

**2026-09-28: main-site conversion**
- Old GHL iframe form replaced site-wide with the native 3-step form (`SiteLeadForm`). Leads go into GHL tagged `website-lead` + `nashville`/`boise`, with the page path as the source and a summary note. Boise ZIPs (83xxx) route to the Boise market.
- Form moved directly under the hero on all 33 Nashville and Boise service and city pages. The contact page form has a message field.
- `/thank-you` fires `generate_lead` and shows the Boise number for Boise leads.
- Every phone tap on the main site now pushes `phone_call_click` (`lead_source: website`), so the GTM call-tap conversion covers the site too.
- Homepage schema lists both Nashville and Boise; Boise has no address or map pin (no office yet).
- Tested locally: test lead landed in GHL with the right tags, source, and state.

**2026-09-26 / 27**
- Merge audit, keyword audit, OpenSEO project set up.
- 8 blog posts and a blog index live at `/nashville/blog`; Brentwood page expanded; nav, footer, and sitemap updated.
- Canonicals, sitemap, and robots moved to www; apex → www redirect set to 308; duplicate brand in page titles fixed.
- Search Console Domain property verified; www sitemap accepted (48 pages); Search Console and GA4 connected in OpenSEO.
- Local SEO audit (LOCAL-SEO-AUDIT.md).
- Business Profile: description rewritten, hours set to 24/7, website link points to `/nashville`.
- Site schema matches the Business Profile; footer shows the address and map link.
- Owens Corning and GAF named on the roof replacement page (with the disclaimer).
- Trusty project map on `/nashville`; mobile headline/breadcrumb fix.
- BLOG_CONFIG.md; blog post: roof repair cost (live).
- Link prospecting research (LINK-PROSPECTS.md).

**2026-09-28**
- Running TODO list created; keyword research and content plan (CONTENT-PLAN.md).
- Google Ads audit (PPC-AUDIT.md): $1,821.51 / 212 clicks / 0 leads. Causes: the mobile form, broad-match waste, and location/language settings.
- GHL access set up (Token 1). Internal contact "Stellar Game Plan (internal)" created; 10 Priority 1/2 tasks added in GHL, assigned to Brandon.
- GHL read access set up (Token 1). Confirmed no CRM contacts or form submissions from the funnel since the ads started; "Ai Studio Form Lead – Google PPC" workflow is still a draft; most GHL automations are drafts.

## Open from 2026-11-27 (Meta + timesheet)

- [x] 2026-11-27 Meta budget fit to ~$4,000/mo: Custom Estimate $80/day, Nate Videos Round 2 $50/day (starts Dec 1); Wave 1 campaign paused.
- [ ] Claude: check Round 2 (ad set `52560516198901`) and Custom Estimate around Dec 5-8: leads in GHL (`fb lead`), cost per lead, bookings. No edits before then.
- [ ] Brandon: tell the agency Wave 1 is paused, if they built it.
- [ ] Brandon: Reset password on Nate's timesheet login (`nate.sneed`) and have Nate set his own.
- [ ] Claude: remove Test Caller and its test hours when Brandon is done testing.
- [x] 2026-11-27 Timesheet outage fixed: Neon to Launch (Brandon) + background-refresh fix live (`32393fb`).
- [ ] Brandon: check the Vercel/Neon bill after a week; optionally cap Neon max compute at 0.25 CU (Neon console). outlier-finder-db is on Launch too.
- [ ] Optional later: finish the Supabase move (stellar-team2 is linked; needs the DB password in `TEAM_DATABASE_URL`), or delete stellar-team2 and the paused Oregon stellar-team.
