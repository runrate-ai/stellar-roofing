# Decisions (don't re-argue these)

Newest first. Each one says what was decided and why.

| Date | Decision | Why |
|---|---|---|
| 2026-10-21 | **`/goodlettsville` is the home page of the Nashville market**; Nashville is a regular location page at `/nashville/service-areas/nashville`. `/nashville` and the old Goodlettsville city page 301 to the hub. Services, service areas and blog **stay under `/nashville/...`**. | Brandon's call, to match the Google Business Profile address (110 Space Park N, Goodlettsville). Kept the child URLs so pages that already rank don't move. Trade-off noted: Nashville head terms now rely on the Nashville page, the title, and body copy. |
| 2026-10-21 | The hero no longer says "Nashville's Most Trusted Roofing Company". It says "Goodlettsville's Local Choice for Roof Repair & Replacement". | The "most trusted" claim couldn't be verified. |
| 2026-10-21 | Exit popup, offer bar and hero form use only claims that apply to every job: free inspection, written estimate, price match, lifetime workmanship warranty. Free gutters and the Puppy Promise appear only in the offers section, labeled retail (non-insurance) only. No countdowns, no "limited time", no "pay full price" decline button. | Honesty rules in CLAUDE.md; offers are retail-only. |
| 2026-10-17 | SMS consent on forms is an **optional, unchecked box**; texting only people who tick it (tag `sms-consent`). Terms and Privacy links in every form footer. | Needed for A2P 10DLC; consent can't be a condition of purchase. |
| 2026-10-16 | **No second or keyword domains** (e.g. bestrooferinnashville.com). A plain 301 for brand variants is fine, but no SEO value. | Doorway/spam risk, "best" claim can't be verified. |
| 2026-10-14 | Metal roofing: Stellar installs **all types**, covered by the lifetime workmanship warranty. **No metal price on the site.** No brand named until Brandon confirms. | Brandon's words. |
| 2026-10-14 | **The Stellar Puppy Promise** copy matches Nate's video (Stellar picks up the dog; play day; bath, teeth, ears, nails). Retail (non-insurance) replacements only, Dog Oasis, up to $75. | Brandon: "whatever he said in the video." |
| 2026-10-16 | **Google Ads PPC is paused** (no leads or conversions). **Meta ads launch in a few days.** | Brandon's decision. Funnel conversion problem (3% form start, 0 call taps) must be fixed before paying for more traffic. |
| 2026-10-16 | **No Google Local Services Ads** for now. | Brandon said no. Reviews + Business Profile are the local-ranking plan instead. |
| 2026-10-22 | Going forward Nate enters the customer's **name, phone and email** on every new CompanyCam project. Old projects are left as they are. | Without contact details the bridge can't find or text anyone (0 of 25 recent projects had them). |
| 2026-10-22 | Leave the existing Tennessee (27) and Idaho (15) pipeline opportunities as they are; Brandon is asking Nate about them. Claude does not delete CRM records. | Several are live jobs (Build Scheduled, Collections). |
| 2026-10-22 | **CompanyCam = inspections and production; GHL = every lead and all follow-up.** A CompanyCam project is created by Nate on site at the inspection, not when an appointment is booked. No-shows and un-inspected leads never go into CompanyCam. | Keeps CompanyCam clean; it's the tool Nate opens first on site. Agreed by Brandon and Nate on the 2026-10-22 call. |
| 2026-10-22 | After an inspection Nate adds one outcome label in CompanyCam: **good lead, bad lead, or manual**, state first (e.g. "Tennessee Good Lead"). The label fires a GHL automation: good = follow-up texts, bad = disqualified (no follow-up), manual = parked for Nate/Britney to decide. Each state's labels share one color. | Labels sort alphabetically, so the state prefix groups them. Projects can carry several labels and be filtered by label. |
| 2026-10-22 | The first follow-up text is an automation (e.g. the appointment confirmation); **Conversation AI takes over once the homeowner replies.** Nate is notified only of real replies, not STOP or not interested. Replies go to the 615 number and thestellarroofing@gmail.com. | Conversation AI is believed not to start a thread itself (unverified). |
| 2026-10-22 | Idaho stays in the **same GHL sub-account**, with a new Boise 208 number. Reporting must still split spend and revenue by state. | Brandon and Nate, same call. |
| 2026-10-22 | Stay on **CompanyCam** (not JobNimbus, AccuLynx, Pipedrive) and connect it to GHL. | Photos are the one thing GHL lacks; Nate dislikes AccuLynx from his last job. |
| 2026-10-05 | Brandon's goal for PPC is **lead volume**. He doesn't consider tracking whether each lead closed important right now. | His words. Still report real people, not Google's conversion count. |
| 2026-10-04 | Analytics: **PostHog Cloud (US)** for recordings and funnels; keep Google Analytics for counts. Not Plausible, not Clarity, not self-hosted PostHog. | Free at this traffic; recordings + funnels + A/B tests in one tool. |
| 2026-10-04 | Don't install the big third-party skill/agent catalogs (claude-skills, claude-code-templates). Cherry-pick one piece only for a specific need. | Mostly irrelevant here; unreviewed code; more skills slows the assistant. |
| 2026-10-02 | **Street address is required** on every lead form. | Brandon asked. Nate can look at the roof and plan the route before calling. Watch form completion; loosen first if leads drop. |
| 2026-10-02 | Booking calendar appears **after** the form (thank-you page), not instead of it. Bookings aren't a separate Ads conversion. | The form captures the lead and the ad click ID first; avoids double counting. |
| 2026-10-02 | See and change Google Ads through **Google Ads scripts + a report Google Sheet**, not the Ads API or a paid connector. | No approval wait, free, no third party in the account. |
| 2026-09-29 | Relaunch as a **new campaign**; pause the old one, don't delete it. | Old one had zero conversions, so no bidding history to lose; clean before/after numbers; old search terms feed the negatives. |
| 2026-09-29 | Start on **Maximize clicks with a max CPC**, phrase and exact match only, Search network only, Presence-only locations. Switch to Maximize conversions after ~15 conversions and lower the $1,000 placeholder conversion values first. | The old campaign's waste came from broad match, search partners, and "presence or interest". |
| 2026-09-29 | No overlay accessibility widget (UserWay etc.); fix accessibility in the site code. | Overlays don't make a site compliant and don't prevent lawsuits. |
| 2026-09-29 | Not using Customers.ai (visitor identification). | Too little traffic; TCPA risk texting people who never opted in. |
| 2026-09-28 | Offer: price **match** (not beat), free gutters, Dog Oasis dog day (daycare + bath, up to $75). Gutters and dog day are retail-only and stay off storm/insurance traffic. | Brandon's call; insurance-inducement question is still open. |
| 2026-09-28 | Reviews stay off the site for now. | 2 of the 3 supplied were written by team members (FTC rule). |
| 2026-09-28 | **Boise stays** on the homepage and indexed, with no address in its schema. | Boise customers search the brand and saw "only Nashville"; there's no Boise office or Business Profile yet. |
| 2026-09-28 | Task tracking: `TODO.md` in the repo plus GHL tasks. Notion/Reminders dashboard deferred. | "As long as we have a to-do list and tasks in GHL, that's good for now." |
| 2026-09-28 | Priority order: PPC funnel and ads → GHL number swap after A2P → local SEO (reviews, listings) → content. Main-site ranking and conversion was later moved up. | Brandon set it. |

- 2026-10-24: **Meta: no Messenger ads.** Brandon: the Oct 19 Messenger campaigns were "terrible" (Meta counted 20 leads at $4.84-$8.81 each, none were good). Use Meta lead form (instant form) ads only. As of 2026-10-24 no good leads have come from Meta. Meta Ads connector is live; Ad Account 2 (`1608227207343251`) is the Stellar account to read. Ignore the other Stellar account (Advertizo campaigns) unless Brandon says otherwise.

- 2026-10-24: **Meta ads price moves from $5,999 to $6,299** to match the agency's offer (Brandon; he works with Nate directly, so Nate's OK on $6,299 and the free-gutters terms is Brandon's to confirm). Agency leads have turned into several real jobs; both ad accounts keep running with the area split (split not yet agreed). New cards: `meta-ad-images/new-roof-6299-{a,b,c}-{45,916}.png` (source `meta-ad-scripts/new-roof-6299-src/`). Drafts staged in Ad Account 2, Ad set 2: Price Card A/B/C - $6,299 (ids 120257449030860196, 120257449031400196, 120257449032270196); Brandon attaches the form and publishes; then Claude pauses the three $5,999 Price Card ads (120257448632430196, 120257448633730196, 120257448633890196). The v9 video says $5,999 aloud: leave paused.

- 2026-11-04: **No AI video for now.** Brandon skipped the 30-second Seedance winter video (about $11). AI still images of Nate are fine (with Nate's OK and Meta's AI disclosure). The plan stays in `Desktop/Stellar Meta Ads/30-Second Video Plan.md` if he changes his mind.

- 2026-11-04: **Phone on Meta ad images is (629) 356-4290** (the GHL number), per Brandon. Fits the rule that the GHL number goes on ads and the funnel only; the website, Business Profile, listings and organic Page posts stay (629) 277-4249.

- 2026-11-05: **Stellar is bonded** (Brandon confirmed). "Licensed, insured & bonded" is now a confirmed claim and can go in copy alongside the list in CLAUDE.md. First used on the Facebook cover.

- 2026-11-05: **Meta ad image sizes going forward: Square 1:1 (1080x1080), Vertical 9:16 (1080x1920), Horizontal 1.91:1 (1200x628)**, each laid out on its own. Brandon's screenshot of Meta's placement-crop screen showed our 4:5 designs letterboxed with a warning in the Square and Horizontal slots. Don't redo existing creatives; apply to new ones. Organic Page posts can stay 4:5 or 1:1.

- 2026-11-05: **Facebook cover uses (629) 356-4290** (Brandon: "this is the phone number"). Brandon then said to switch the 10 scheduled Page posts too (done the same day). So Facebook Page posts and the cover use (629) 356-4290. Website, Google Business Profile and listings stay (629) 277-4249 per CLAUDE.md unless Brandon changes that rule.

- 2026-11-05: **Nashville / Goodlettsville phone is now (629) 356-4290 everywhere** (Brandon chose "Site + Google profile"). Replaces (629) 277-4249 on the website, funnel, ads, Facebook, Google Business Profile and listings, so they keep matching for local ranking. Boise stays (208) 370-8599. Supersedes the earlier rule that the main site and listings stay on 277-4249. Website change pushed live 2026-11-05 at Brandon's go (merge `eb0b3cc`); verified on the live site and funnel: only 356-4290 on Nashville pages, Boise unchanged, no 277-4249 left. Brandon changes the Google Business Profile the same day, then Yelp, Bing Places, Apple, BBB, Nextdoor, GHL Listings and the Facebook Page's About phone. Unverified: that calls to 356-4290 ring Nate.

- 2026-11-05: **No job prices go to Meta.** Brandon: "a won deal is a won deal." The Closed Won CAPI workflow sends the lead-form stage with no value, and the website Purchase event with a flat value of 1 (Meta requires a value on Purchase; 1 is a counter, not a price).
- 2026-11-05: **The Meta ad account is "Stellar Roofing and Restorations" `1324812369421225`, not "Account 2" `1608227207343251`** (Brandon: "account 2 is the wrong acount... its suppuse to be the stellar roofing and restorations ad account"). Replaces the Oct 24 note that called 1324812369421225 the agency's account and said to work only in Account 2. Audiences, ads and reporting go in 1324812369421225.
- 2026-11-10: **Facebook-lead voice sequence** (Brandon): Dakota calls 24h after the lead if there's no reply, then text, voicemail drop, call, repeating for 2 weeks; any reply or booking stops it (the conversation AI agent handles replies); only the text 24h after a missed call (no instant missed-call text, so workflow 1.2 goes off); voicemail drops in Nate's ElevenLabs voice; touches Mon-Sat 9-6 Central. Nothing in GHL gets published until Brandon reviews it.
- 2026-11-10: **Stellar offers financing** (Brandon: "Yes, we offer it"). It may be mentioned as "financing options available"; never state rates, terms, approval odds, promotions or a lender. The team reviews it with the written estimate.
- 2026-11-10: **'Ghosted' = a lead that never replied and never booked within 14 days of coming in** (Brandon). Matches the 14-day Facebook sequence. GlassHouse leads count as responded (they replied yes in GlassHouse); Premura leads are never marked ghosted (set by phone).

- **2026-11-12: Price offer is now match plus beat by $250.** Stellar matches a true apples-to-apples written quote and beats it by $250. Brandon chose to keep and feature Nate's line from the compare-quotes video (IMG_1363) and to update the old "match, never beat" rule. Condition must always be stated (same scope, written quote). The website, funnel and older ads still say price match only; not changed yet.
- 2026-11-17: Brandon chose to publish the FB voice AI sequence (1.4, 1.4a, 1.4b), switch off 1.2, and enroll all no-reply Facebook leads, knowing the form's consent wording for AI calls and the voicemail recordings had not been checked.

- **2026-11-19: Record Krystle's cold calls without a recording notice.** Brandon chose this after Claude explained the all-party-consent risk (CA, FL and others; the list has such numbers). Don't re-argue it; if asked, the setting is per number in Phone System.

- **2026-11-23: Juan Carlos dials only through WAVV.** His GHL phone calls show the main number (629) 356-4290, so callbacks miss him. Brandon chose WAVV only over buying him a GHL number.

- **2026-11-23: Cold-call callbacks ring the caller Mon-Sat 9-6 Central; otherwise voicemail.** Brandon chose hours plus voicemail over forwarding to personal cell phones.

## 2026-11-24: Caller pay is straight hourly pay
Callers are paid hourly rate x paid hours (currently $7/hr), no overtime, no gross/withholding wording on the timesheet. Brandon: "its just straight pay. 7 times whatever hours they worked." Don't add overtime back unless he asks.

## 2026-11-27: Nate owns the timesheet
Nate Sneed is the timesheet Owner; Brandon is an admin with the same everyday access and manages it. Other admins cannot remove the owner's admin access or turn the owner off; only the owner hands ownership on.

- **2026-12-03: Keep all Meta lead campaigns running (~$240/day: Christmas TV $100, Custom Estimate $80, Round 2 $60).** Brandon: "Keep all running", after hearing it is over the ~$4,000/mo budget from Nov 27. Do not re-suggest pausing on budget grounds alone; judge by real leads/bookings.

## 2026-12-07: Facebook funnel filter rules (Brandon's picks)
For the dedicated Facebook funnel page (replaces instant forms for new ads):
- **Service area:** accept Davidson, Sumner, Wilson, Rutherford, Williamson, Robertson, Cheatham, Montgomery, Dickson and Maury ZIPs. Everything else (outer Middle TN, East TN, other states) gets a polite stop screen.
- **Mobile / manufactured homes:** stopped.
- **Stopped visitors (out of area, renters, mobile homes):** dropped. Nothing to GHL, no Meta Lead event; counted in PostHog only.
- **Offers on the page:** Christmas offer plus free gutters and the Puppy Promise, labelled retail replacements only (this overrides the Dec 3 "no other offer" for this page). So no insurance/claim sections on this page.
Why: 26 of 55 Facebook leads from Nov 7 to Dec 7 were outside the core area and none of those booked.

## 2026-12-07: Christmas TV is limited to 10; 7 left
Brandon: "only 10 are being given away and theres only 7 left". The Facebook funnel page shows this (`tvsTotal` / `tvsLeft` in `lib/funnels.js`, entry `christmas`). Update `tvsLeft` only from a count Brandon or Nate gives; never guess. The page also has a 10-minute per-visitor timer at Brandon's request; its wording must not say the offer or a hold expires at zero.

- 2026-12-09: Service area for lead ads = homes within 50 miles of Goodlettsville, TN, not 'Middle Tennessee' (Brandon). Form 11 asks it that way. The funnel's county ZIP list and the ads' 50-mile-around-Nashville targeting predate this and have not been changed.

- 2026-12-09: Meta lead campaigns are capped at $200/day total (Brandon). Split set that night: Form 11 instant-form ads $125, website funnel $75, carousels paused.
