# Session log

Newest first. A few lines per session: what was done and what was decided. Details live in git history and the docs each entry points to.

## 2026-10-22

- Call with Nate: CompanyCam = inspections/production, GHL = all leads; outcome labels Good/Bad/Manual, state-first. Renamed CompanyCam labels (TN red, ID blue), created GHL `cc-*` tags, wrote the cold-call script (`sales-scripts/cold-call-script.md`).
- Built and shipped the CompanyCam → GHL bridge (`app/api/companycam-webhook/route.js`), Vercel env set via CLI (project linked), webhook 302627 registered, four GHL workflows published, live end-to-end test passed. Found Nate's past projects have no customer contact info; he will add name/phone/email going forward. Brandon deleted the old "GHL" CompanyCam test token.

- Published GHL workflow "No-Show: Disposition" (status No-show → tag `no-show`, Cold Call Appointments → No-Show, reschedule text). Safety-net workflow held back pending Brandon's decision. Waiting on Ryan (Premura) to sync dispositions.

## 2026-10-21 (SEO check, popup, Goodlettsville home page)

- Full OpenSEO check (crawl, Search Console, indexing, Business Profile, Maps grid, Analytics). Crawl clean (only long titles/descriptions). Maps: found at 7 of 9 grid points (was 4), center #2. GBP 4 reviews, 11 photos, 1 category. GSC 28 days: `/nashville` 16 clicks, city pages 600-1,300 impressions and ~0 clicks. Storm-damage, Franklin, Goodlettsville, Brentwood still not indexed; Google has not recrawled the pages Brandon requested.
- Built and pushed: exit-intent popup (`components/ExitIntentPopup.jsx`, Nashville pages only, once per visit, 7-day snooze), offer bar above the header, compact two-step hero form (`twoStep` prop on `FunnelForm`), 5-step process, offers section. Test lead went through (updated the existing `test` contact for 615-555-0142; sms-consent tag present).
- Moved the Nashville market home page to `/goodlettsville` (`hubPath` in `lib/config.js`) with 301s from `/nashville` and the old Goodlettsville city page; hero rewritten Goodlettsville-led. Pushed (`9be096f`).
- Local dev server hung twice (iCloud); fixed with `rm -rf node_modules .next && npm ci`. A stale `.git/index.lock` blocked one commit; removed it.

## 2026-10-21 (Chamber badge)

- Chamber activated Stellar's listing. Moved the badge from the `/nashville` hero to the Nashville footer (all `/nashville/*` pages), set `secure: true`, dark text on the card. Pushed. iCloud had offloaded files and duplicated git refs again; fixed.

## 2026-10-20 (Chamber badge)

- Added the Goodlettsville Chamber member widget (`components/ChamberBadge.jsx`) to the `/nashville` hero only (Brandon: not the two-market homepage). Hidden until ChamberMaster activates member 2789. Merged 19 GitHub commits into local first; pushed to `main`. Fixed iCloud offloading again (source files and node_modules).

## 2026-10-20 (Meta ad videos)

- Built Meta ad videos from Nate's real promo footage (`meta-ad-clips/stellar-nate-kinetic-30s-*.mp4`) and an AI b-roll version rendered in Hyperframes (`stellar-ai-hyperframes-{916,45,11,169}.mp4`, ElevenLabs "Brian" voice). Scripts, build code and `UPLOAD-GUIDE.md` are in `meta-ad-scripts/`; Hyperframes projects in `hyperframes-ad*/`.
- Higgsfield API key is in `~/ig-carousels/.env`; helper `~/ig-carousels/tools/higgsfield/gen.py`. Kling 3.0 std is about $0.42 per 5s clip, Seedance 2.5 about $2.31 (720p). Balance not readable by API; the $10 Brandon added is mostly spent.
- Decided: Traffic objective (landing page views) until a Meta Pixel exists; GTM steps for the pixel and Lead event are in the guide. No Meta Pixel in the site code.
- Later the same day: moved to v7 (real footage + AI intro, Nate voice clone on ElevenLabs `eleven_v4` with only `speed` set, the way Brandon's reels are made; the earlier robotic takes forced v2 with custom stability and SSML pauses). Voice key and the "Nate" clone are on the ElevenLabs account in `~/ig-carousels/.env`. Builders: `hyperframes-v3/gen7.py` (ASPECT=916|45|11|169).
- Brandon did not like the AI version (too slow, 10 shots, big captions vs the reference). v3 rebuild (about 28 Kling shots, about $12) is on hold. 10 owner-video hooks written (`owner-video-hooks.md`).

## 2026-10-17

- Built and pushed: A2P consent (checkbox, privacy/terms SMS sections, footer links on every form step), form in the `/nashville` hero, funnel mobile fix, metal roofing copy, Puppy Promise, promo video. Bing Webmaster checked (set up, 51 URLs, 0 errors). PostHog funnel report done (59 visitors, 2 form starts, 0 leads). Competitive landscape saved in OpenSEO. Plan and timeline added to TODO.md. Decisions: no LSAs, Google PPC paused, Meta coming, no second/keyword domains. Brandon claiming Yelp; Nate asking Dog Oasis for a backlink.

## 2026-10-14

- Promo video (YouTube unlisted) added as click-to-play on `/nashville` and all funnels; "The Stellar Puppy Promise" band added to `/nashville` and funnel copy aligned to Nate's video transcript; Dog Oasis linked. Brandon confirmed: installs metal roofs, max CPC $12. Negatives script (60 terms, no "metal") handed over to run. TODO.md got a "Next up" table.

- Local SEO audit (OpenSEO): #3 of 20 for "roofing company" at the storefront, found at 4 of 9 grid points (0 in top 3), not in top 21 downtown. Profile has 4 real-looking reviews and 9 photos (was 0 and 0 on Sep 27), so the earlier "0 reviews" note in NOW.md, TODO.md and the OpenSEO business overview was corrected.

## 2026-10-12

- PPC check from the sheet (full export) and GHL. $605.15 / 69 clicks / 1 real person since launch; nothing since Oct 2 ($498, 54 clicks). Budget now $75/day. "roof repair company" has quality score 1. Wrote 60 new negatives into `add-negatives.js` (not yet run). Brandon confirmed he requested indexing for the 8 URLs.

## 2026-10-07 (local session)

- Merged the cloud branch `claude/jolly-lamport-52yppj` into local `main` (fast-forward, not pushed). The fetch first failed on iCloud duplicate files in `.git` (`refs/heads/main 2`, `refs/remotes/origin/main 2`, `index 2`, `index 3`); moved them out of the repo.
- Rankings + Search Console check through OpenSEO (184 credits). 15 clicks / 4,228 impressions since Sep 26. One page-1 ranking ("roof replacement nashville", cost blog post); nothing else in the top 50 for Nashville head terms or city terms. Found storm damage, Franklin, Goodlettsville, Brentwood pages not indexed. Details in NOW.md.
- Ran the OpenSEO `seo-audit` skill and saved the report in OpenSEO ("SEO Audit — Oct 7, 2026"). Verdict: site is technically clean; the blockers are indexing, zero reviews/listings, and no job proof on city pages.
- Note: the cloud session dated its entries 2026-10-08, a day ahead of the Mac's clock.

## 2026-10-08

- SEO + ads check (cloud session). Ads: $293.81, 37 clicks, 3 conversions, none since Oct 2; Oct 5–6 limited by budget (56% lost). Updated `add-negatives.js` with 30 competitor/DIY terms. GHL not checked (no token in the cloud). SEO technical crawl clean; titles too long is the only finding.

## 2026-10-06

- Wrapped up the long setup session. Brandon confirmed he'll use short per-task sessions from now on. Nothing in progress; next scheduled work is the 2026-10-08 ads review.

## 2026-10-02 to 2026-10-05

- Built the three remaining ad groups by script; verified all four ads approved.
- Set up the "Stellar Ads Report" Google Sheet (daily) and the add-negatives script; negatives went 131 → 161 → 182.
- Added the GHL booking calendar to the funnel and main-site thank-you pages.
- Made the street address required on all lead forms.
- Installed PostHog (US Cloud) on the funnel and the main site.
- Fixed the lead API so it no longer replaces a contact's existing GHL tags. Found because a live deploy check of mine overwrote my own test contact.
- First-week ads result: $170.34, 22 clicks, 1 real person. Impression share ~17%, mostly lost to rank.
- Created this second brain (`CLAUDE.md` + `brain/`).

## 2026-09-29 to 2026-09-30

- Relaunched Google Ads as a new campaign, walked through setup screen by screen (PPC-LAUNCH.md).
- Wrote the negative keyword list (NEGATIVE-KEYWORDS.md) and the copy-paste ad groups (PPC-ADGROUPS.md).
- Discovered "Phone Call Clicked" was already wired in GTM; removed Google-AI sitelinks ("Services In Boise").

## 2026-09-28

- Rebuilt the PPC funnel: native 3-step form straight into GHL, new offer (price match, free gutters, dog day), Trusty photos.
- Main-site conversion work: form under the hero on 33 pages, `/thank-you` conversion, phone-tap tracking, dual-location schema.
- Ranking work: six city pages, commercial/storm/emergency upgrades, Owens Corning Duration blog post, "Shingles we install" line.
- Google Ads audit (PPC-AUDIT.md): $1,821.51, 212 clicks, 0 leads.

## 2026-09-26 to 2026-09-27

- SEO merge audit, keyword audit, OpenSEO setup, 8 blog posts and blog index, www canonical fix, Search Console verified, local SEO audit, Business Profile updates, link prospecting.
- 2026-10-23: Recreated a reference ad (screen recording, "$6,299 + free gutters" script) with Nate's ElevenLabs clone (`Uiaj1fueaPg6XPe4Dsg7`, `eleven_v4`). Brandon chose $6,299 and every line verbatim (unconfirmed claims: $6,299 vs the confirmed $5,999, "own crews", "same materials"). Output `meta-ad-clips/stellar-recreate-6299-nate-916.mp4`; picture is the original recording (664x1154, other company's footage), audio replaced and fitted sentence by sentence (1.0-2.0x speed-up). Work files in `meta-ad-scripts/recreate-6299/`. ElevenLabs key + `NATE_VOICE_ID` now in `.env.local`.
- 2026-10-24: Connected the Meta Ads connector (official, `mcp.facebook.com/ads`). Reviewed Ad Account 2 (`1608227207343251`): Messenger ads junk, instant-form ads $148/lead, v9 paused, $5,997/$5,999 headline mismatch found. Uploaded the 3 price cards, staged 3 drafts (Price Card A/B/C) in Ad set 2; Brandon attached the form and published them. Read the agency account (`1324812369421225`) read-only for a comparison (heavy audience overlap, $6,299 offer, $65/lead). Brandon will settle price/offer with Nate himself. Details in NOW.md.
- 2026-10-24 (later): Price changed to $6,299 in Meta. Brandon attached the form and published Price Card A/B/C - $6,299 in Ad set 2 of Ad Account 2; they are ACTIVE. Claude paused the three $5,999 Price Cards and the two weak old ads (Ad 2, Ad 1 - vision test). Now delivering in Ad set 2: only the three $6,299 cards ($90/day). v9, Messenger and the other old ads stay paused; the $5/day awareness campaign is still active. Next: judge by real people in GHL (tag `meta-lead`) after ~$50-70 per ad; audience split with the agency still to be agreed by Brandon/Nate.
- 2026-10-25: Recreated the "SAVE THOUSANDS / FREE GUTTERS INCLUDED" sign photo with the Higgsfield API: `meta-ad-images/ai-photos/save-thousands-sign-4x5.jpg` (1080x1350, AI-generated person: turn on Meta's AI disclosure; "save thousands" is unverified, Nate to OK). Brandon approved it. How: `~/ig-carousels/tools/higgsfield/gen.py xai/grok-imagine-image-2.0` with `image_urls:["@/abs/path.png"]`, `aspect_ratio:"auto"` (it has no 4:5; crop afterwards). Tried-and-not-found model ids: bytedance/seedream/v4/edit, v4.5, google/nano-banana/edit, openai/gpt-image-2/edit, xai/...-2.0/edit. The Higgsfield account inside Claude has 0 credits; the API balance can't be read (check console.higgsfield.ai). Not uploaded to Meta yet.
- 2026-10-26: Made an AI "Nate selfie on a Nashville roof" with the Higgsfield API (`xai/grok-imagine-image-2.0`, reference frame from `~/Downloads/Stellar Roofing Promotional Video - Fine Cut.mp4` at 116s): `meta-ad-images/ai-photos/nate-roof-selfie-4x5.jpg`. Likeness is close; cap logo text reads "RESTORATION" (missing S). AI image of Nate: needs Nate's OK before any ad use, and turn on Meta's AI disclosure. Not uploaded to Meta.
- 2026-10-27: Website: gutters 5" → 6", Puppy Promise value up to $75 → up to $150 (pushed, `93276da`). Live pages not checked in that session.
- 2026-10-28: Advice only: Lightning 100 radio (media kit has no prices or reach; questions for Lesli), EDDM cost (~$0.35-0.50 a home), GlassHouse cold texting flagged as a TCPA risk.
- 2026-10-29 to 10-30: JobNimbus is replacing CompanyCam. Copied all 145 CompanyCam projects and 5,319 photos into JobNimbus (contact, job, tags, mapped stage; 2 same-name projects split; 4 insurance jobs kept in the Insurance workflow). Backup on the Desktop ("CompanyCam Backup", 3.5 GB, with a CSV). Scripts in `scripts/companycam-to-jobnimbus/`, not committed. Proposed a JobNimbus-fed job map, gallery and GHL Social Planner drafts to replace Trusty (not built).
- 2026-11-01: Facebook domain verification tag added to every page (`b565944`). Made a Facebook cover from the hero photo, two bios, and fixed the Page address to Goodlettsville. Researched a "roof age radar" demo: it's a mockup; Davidson County permit data is too thin for roof age, year built would be the basis.
- 2026-11-03: Made a picture-text image from a real Brentwood job photo (`Desktop/SMS Image/`, 3 versions). Declined to label the Brentwood photo "Hendersonville"; made a "Hendersonville's local roofer" headline version instead. Cold texting needs a lawyer's OK and a separate number.
- 2026-11-04: Read every past Stellar session transcript for context. Pulled 17 screen grabs from Nate's Dog Oasis video (`meta-ad-images/dog-oasis-grabs/`, video untouched). Made 5 AI photos of Nate from his 3 selfies with the Higgsfield API (`xai/grok-imagine-image-2.0`, all 3 selfies as `image_urls`): roof selfie, roof inspection, owner portrait, gutter check, shingle samples (`meta-ad-images/ai-photos/nate-ai-*.jpg`). 6 billed generations; plain clothing, no logo. Copies in `Desktop/Stellar Meta Ads/Images/`. Nothing uploaded to Meta or posted.
- 2026-11-04 (later): Wrote Facebook copy for the new images: 5 Page posts and 4 lead-form ads, quoting Nate's exact Puppy Promise line from the promo video (`Desktop/Stellar Meta Ads/Nate Photos + Dog Oasis Copy.md`). Found the live $6,299 price cards still say 5" gutters while the site says 6". Planned (did not build) a 30-second Seedance 2.5 video: no Seedance 2.4 exists; recommended 3 short AI shots plus real footage over one 30s AI clip (`30-Second Video Plan.md`).
- 2026-11-04 (later): Brandon chose concept B ("Is your roof ready for winter?") for the 30-second video. Made the plan build-ready, without generating anything: 72-word script (~25 s at v9's pace), shot list using real Fine Cut footage (tear-off 0:04-0:08, nailing 2:27-2:30, drone 2:33-2:35) and 3 Seedance 2.5 shots from the new Nate photos, prompts, and costs. Seedance 2.5 is $0.46/s at 720p ($13.80 for one 30 s clip); the plan is about $8.30 (~$10.60 with a redo).
- 2026-11-04 (later): Brandon decided to skip the 30-second AI video. Nothing generated or spent; plan file marked skipped and kept for reference.
- 2026-11-04 (later): Made 5 more AI images of Nate on a roof replacement with the crew laying shingles over underlayment (`meta-ad-images/ai-photos/nate-ai-crew-selfie-*`, `nate-ai-checking-crew-*`, `nate-ai-job-in-progress-yard-4x5`), 4:5 and 9:16. 7 billed generations ($0.49); 2 were redos (crew nailing bare underlayment; Nate not smiling). Not uploaded or posted.
- 2026-11-04 (later): Brandon sent 5 competitor ads to copy in Stellar's style. Built leak, last-roof split (shingle + metal), trusted-local-roofer (real drone frame), storm-just-hit and a truck tear-off photo, 4:5 and 9:16 (`meta-ad-images/ref-style/`). Dropped the unconfirmed claims from the references ($99/mo 0% financing, "most homeowners qualify for insurance-covered repairs", another company's slogan). 5 Higgsfield images, $0.35. Not uploaded.
- 2026-11-04 (later): Switched the phone on the 5 new ad designs to (629) 356-4290 at Brandon's request; re-rendered all 10; old 277-4249 versions kept in a subfolder for Page posts.
- 2026-11-05: Gathered every Nov 4 image into `Desktop/Stellar Photos - Nov 4/`. Wrote Facebook copy for the 5 new ad designs, the truck photo and the Nate crew photos (`meta-ad-images/ref-style/ad-copy-new-designs.md`); copies on the Desktop. Not uploaded.
- 2026-11-05 (later): Made 10 Facebook Page posts (images + captions, Mon/Wed/Fri schedule through Nov 30) and a new Facebook cover with logo and offers. Declined "we'll beat any written price" (match only) and left "bonded" off until Brandon confirms. Re-checked yesterday's 10 ad renders for a headless-Chrome cut-off bug: identical, fine. Nothing posted.
- 2026-11-05 (later): Brandon confirmed Stellar is bonded. Cover now says "Licensed, insured & bonded"; re-rendered and saved to all three places.
- 2026-11-05 (later): Brandon set the Meta ad sizes for new creatives: 1:1, 9:16, 1.91:1 (saved in DECISIONS and Claude's memory). Existing creatives left as they are.

- 2026-11-05 (later): Rebuilt the FB cover for the iPhone app (text either side of the centered profile picture) with phone/desktop preview; saved to all three places. Tried to schedule the 10 posts through GHL: the API token lacks Social Planner scope, so nothing was scheduled.
- 2026-11-05 (later): Brandon added Social Planner scopes to the GHL token. Scheduled all 10 Facebook posts in GHL to the Nashville Page only (9:00 AM CT, Nov 6-30), images uploaded to GHL media, read back and verified each targets only Stellar Roofing Nashville.
- 2026-11-05 (later): Brandon: a Page has one cover, make it mobile first. Rebuilt it with bigger text in the two blocks beside the phone's profile picture (v3); renamed the preview image to PREVIEW ONLY so it isn't mistaken for a second banner. Not uploaded.
- 2026-11-05 (later): Cover phone switched to (629) 356-4290 per Brandon; re-rendered and saved to all three places. Scheduled posts not changed yet.
- 2026-11-05 (later): Switched the 10 scheduled Facebook posts to (629) 356-4290: 8 captions and 6 graphics changed, edited in place in GHL (same ids and times), all verified Nashville-only with no old number.
- 2026-11-05 (later): Brandon moved the Nashville phone to (629) 356-4290 everywhere (site + Google profile). Switched 41 spots in 35 site files plus CLAUDE.md on branch `nashville-phone-356` (844c678); local check: Nashville pages and funnel only 356-4290, Boise only 208, no 277 left. Dev server hung (iCloud); fixed with `rm -rf node_modules .next && npm ci`. Not pushed.
- 2026-11-05 (later): Pushed the (629) 356-4290 phone live at Brandon's go (merge `eb0b3cc`, Vercel READY 10:37 CT). Live check: Goodlettsville, Nashville service/city pages, contact, privacy, home and the get.thestellarroofing.com funnel show 356-4290 with tap-to-call; Boise shows only (208) 370-8599; no 277-4249 anywhere. Waiting on Brandon: Google Business Profile, other listings, test call.
- 2026-11-05 (later): Meta Pixel: found Brandon's dataset "Stellar Roofing || Owned" (1621301542805399). Built the pixel (PageView, Lead on thank-you, Contact on call taps; live hosts only; Boise skipped) and a privacy-policy Advertising & Meta section (never phone numbers). Tested with a stand-in fbq locally; production build passes. On branch `meta-pixel`, not pushed. Proposed server-side CAPI instead of GHL's built-in action.
- 2026-11-05 (later): Pushed the Meta Pixel live at Brandon's go (merge `e6411a6`). Verified in a browser: fbevents.js loads and PageView goes to dataset 1621301542805399 on www.thestellarroofing.com and get.thestellarroofing.com; Meta shows last fired 08:53 PT. Did not visit the thank-you page live (no test Lead).
- 2026-11-05 (later): Built server-side Meta CAPI on branch `meta-capi`: Lead copy from the form (deduped by event id), GHL fields meta_fbc/meta_fbp created and verified on the test contact, and /api/meta-conversion for Won deals (tested locally: rejects missing/fake ids, reads the real test opportunity, sends nothing because it is Lost). Build passes. Not pushed; no Meta events sent yet (no token).
- 2026-11-05 (later): Pushed server-side CAPI live at Brandon's go (merge `64d8adb`). Live check: /api/meta-conversion rejects a missing id correctly, but the production GHL token gets 401 reading opportunities (Vercel log), so Won deals can't send until Brandon adds the scope. No Meta token yet, so no server events sent.
- 2026-11-05 (later): Read Brandon's Skool lesson (Hasib, "L5 - Conversion Tracking & Pixels", Loom, frames only): CAPI via a GHL workflow with the native Meta Conversion API action (Funnel/Lead Event, custom FBCLID mapping). GHL data: 21 of the last 100 contacts are Facebook lead-form leads (tag `fb lead`), 34 Premura, 4 GlassHouse, 4 website, 0 Roofle. Wrote `brain/TRACKING-PLAN.md` with event owners, GHL branches, Roofle webhook, privacy change and audiences.
- 2026-11-05 (later): Built tracking v2 on branch `tracking-v2` (tested locally with the test contact: Roofle payload → tag + note, facebook_click_id saved, FormStart/VideoPlay fire; build passes). In Brandon's Chrome: turned on Automatic Advanced Matching and connected the dataset to Ad Account 2 (it had only been connected to the agency's account). Verified via the Meta connector.
- 2026-11-05 (later): Pushed tracking v2 live at Brandon's go (merge `3b1c2d6`). Live check: /api/roofle-lead rejects an empty payload, /api/meta-conversion is 404, new privacy wording live, site and funnel 200.
- 2026-11-05 (later): Built both GHL CAPI workflows in Brandon's Chrome (Drafts): Appointment Booked → Schedule, Closed Won → Purchase with Opportunity Value, each branching Facebook lead form (Lead Event) vs website Facebook click (Funnel Event + FBCLID mapping). Created the custom value placeholder for the token. Not published; not tested.
- 2026-11-05 (later): Removed job prices from the Closed Won workflow (Brandon). Updated both calendar descriptions to (629) 356-4290 via the GHL API. Brandon pasted the token into the GHL custom value (verified set). Got Meta Test Events code TEST26938.
- 2026-11-05 (later): Live CAPI test at Brandon's go: Closed Won workflow published with Meta test code, test contact's deal set to Won, GHL Meta step Success and Meta server event received at 10:19:45 PT. Reverted test code and deal. Closed Won left published (toggle didn't return to Draft); Appointment Booked still Draft.
- 2026-11-05 (later): Brandon: "both live". Published CAPI - Appointment Booked; Closed Won already live. Both show Published in GHL.
- 2026-11-05 (later): Created 11 website custom audiences in Ad Account 2 from the pixel (visitors 30/90/180d, funnel, replacement, storm, started-form-no-lead, tapped-to-call, leads, top 25% time, video players). All active; sizes show Meta's floor until traffic builds.
- 2026-11-05 (later): Built 4 more pixel events (FormStep2, EngagedVisit, RoofleOpen, ChatOpen) on branch `meta-events-v3`; all fired correctly in a local test with a stand-in fbq (Roofle once per session; scroll and 60s triggers both). Build passes. Not pushed.
- 2026-11-05 (later): Pushed pixel events v3 live at Brandon's go (merge `6e3ca49`, Vercel READY 17:28 CT). Live check on /goodlettsville in Claude's browser: EngagedVisit (scroll), RoofleOpen, ChatOpen, FormStart and FormStep2 all sent to dataset 1621301542805399 (form not submitted; fake address, no GHL contact). Created 4 matching audiences in Ad Account 2 (step 2 no lead, engaged 60d, opened Roofle, opened chat).
- 2026-11-05 (evening): Brandon: Account 2 is the wrong ad account; the right one is "Stellar Roofing and Restorations" 1324812369421225. Checked: our dataset is already connected to it (pixel and GHL CAPI unaffected). Recreated 7 of the 15 WEB audiences there; the other 8 were blocked by Claude's permission check, pending Brandon's OK. Account 2 copies left in place. Fixed SYSTEMS/NOW/DECISIONS.
- 2026-11-05 (evening): At Brandon's "Yes, create them", created the other 8 WEB audiences in Stellar Roofing and Restorations 1324812369421225; verified all 15 active there. Account 2 copies still in place (no harm).
- 2026-11-07: Answered: the pixel sends 9 website events, not only PageView (Meta had received 7 by Nov 5; Lead, Contact, VideoPlay waiting for real visitors). Reworked the exit popup triggers (desktop top-edge fix, phone swipe fix, new came-back trigger, off after call/chat/thank-you, `?exitpopup=test`). Tested locally with simulated events at desktop and phone size; not committed or pushed, waiting for Brandon.
- 2026-11-07: Pushed the exit popup rework live at Brandon's go (merge `6d1eab9`, Vercel READY 09:09 CT). Live check on www.thestellarroofing.com/goodlettsville?exitpopup=test: exit through the bottom ignored, fast exit through the top showed it, and leaving the tab for 2s then returning showed it. Not tried on a real phone.
- 2026-11-07: Turned the exit popup off on the brand homepage `/` (exact match; it serves Nashville and Boise and the copy says Goodlettsville) at Brandon's request. Pushed live at his go (merge `f18cb2a`, Vercel READY 11:09 CT). Live check: no popup on `/` after a top exit; /goodlettsville still shows it.
- 2026-11-10: Built the Facebook-lead no-reply sequence in GHL (Brandon's Chrome) as two DRAFT workflows, not published: `1.4 FB Lead - Voice AI No-Reply Sequence (14 days)` (tag `fb lead`; 5 Dakota Voice AI calls, 4 texts, 4 voicemail drops, a day apart, Mon-Sat 9-6 Central) and `1.4a FB Lead - Exit Voice Sequence (replied or booked)` (removes the lead from 1.4 on any reply or booking). Made 2 voicemails with Nate's ElevenLabs clone (`meta-ad-clips/voicemail/`), uploaded to GHL media. Brandon chose: stop on reply, 24h text only (he turns off `1.2 Dakota AI Call Follow-Up`), Nate voice VM, Mon-Sat 9-6. Not tested. Flagged agent issues ("Roofer's AI assistant" disclosure, financing question, old 277-4249 number in the conversation AI prompt).
- 2026-11-10 (later): At Brandon's go, fixed the agents: Dakota disclosure now names Stellar Roofing (Custom, verified), Dakota's "looking to finance" goal line now asks insurance claim vs paying themselves (published); conversation AI instructions 5x 277-4249 -> 356-4290; knowledge base 2 FAQs + "Stellar Company Facts" 277-4249 -> 356-4290. All checked after reload. Found the KB claims Stellar offers financing (3 entries); asked Brandon, not changed.
- 2026-11-10 (later): Brandon confirmed Stellar offers financing. Restored Dakota's original "looking to finance" goal line and published (verified after reload); added financing to CLAUDE.md confirmed claims (never quote rates/terms/lender). KB financing entries left as they were.
- 2026-11-10 (later): Facebook Leads pipeline: added AI Follow-Up Sequence, No Response - 14 Days, Responded; renamed Inspection Booked to Appointment Booked; reordered (old Dakota Called / No answer - SMS sent kept at the end). Moved the 7 FB leads who booked to Appointment Booked by API (verified 7/29). Rewired drafts: 1.4 now triggers on FB opportunity created at New Lead and moves stages at Call 1 and at the end; 1.4a = replies -> Responded; new 1.4b = bookings -> Appointment Booked. Checked no live workflow triggers on stage changes first. Nothing published.
- 2026-11-10 (later): Moved 8 FB leads who replied (SMS or Messenger) to Responded via API, skipping 2 opt-outs; verified each opportunity. Pipeline now 21 New Lead / 8 Responded / 7 Appointment Booked. Brandon asked for a KPI dashboard next.
- 2026-11-10 (later): Built GHL dashboard "Stellar KPIs" (16 widgets: leads, sources, appointments by status/calendar, opportunities, FB funnel and stages, close rate, Meta and Google ad reports). Found GHL's Meta report is connected to Account 2, not the main Stellar account ($858 vs $6,622 last 30 days). Corrected my earlier count: of the 7 FB bookings, 6 were in the past (Oct 28 to Nov 9) and 1 is upcoming (Nov 11), not 5 and 2.
- 2026-11-10 (later): At Brandon's "Yes, check and switch", changed GHL's Meta reporting ad account from Account 2 to Stellar Roofing and Restorations (Facebook integration > Settings > Ad Account; lead sync untouched). Reporting page matches Meta exactly. Fixed the KPI dashboard's Meta tile (stale until its account was re-saved): $6.74K / 2.56K clicks last 30 days, matches Meta. Added a Meta ad spend tile. Found Meta counts 81 leads vs 36 FB opportunities in GHL (unexplained).
- 2026-11-10 (later): Brandon asked for a simpler dashboard (leads from all sources, booked, ghosted) and a GlassHouse tag. Found GlassHouse contacts arrive with Source 'GlassHouse' only. Tagged 119 contacts by API at his OK (source + responded/booked/ghosted tags). Rebuilt Stellar KPIs: top row Leads in 141 / Responded 89 / Booked 34 / Ghosted 1, leads-per-day chart, six source tiles, Meta report, blue theme; numbers match the API. Built 6 draft workflows (2.1-2.6) to keep the tags current; none published.
- 2026-11-10 (later): At Brandon's "Yes, publish them", published workflows 2.1-2.6 (lead source and status tags); API shows all six published. They only add/remove tags; no messages. New leads now get tagged automatically; ghost check fires 14 days after a fb lead / website-lead tag.
- 2026-11-10 (later): Answered dashboard customization (native widgets/themes/custom metrics vs agency-wide Custom CSS/JS). At Brandon's "Yes, add them", built 4 custom metrics and added them to Stellar KPIs: Potential lead value $1.44M, Booked value $340K, Booking rate 23.61%, Cost per Facebook lead $187.86; numbers checked by hand (144 leads, 34 booked, $6.76K / 36).
- 2026-11-10 (later): At Brandon's "Yes, move them up", moved the 4 value tiles to the second row of Stellar KPIs (under Leads in / Responded / Booked / Ghosted). Asked about colors: set the dashboard theme to Custom with Stellar navy #0B1547 titles and blue #3D4EDB numbers, charts and links. Layout and colors checked after a full reload.
- 2026-11-12: Edited Nate's desk video (custom estimate, no sales visit) into a 33s ad cut and a 46s full cut, vertical and square, with captions and motion graphics (`meta-ad-clips/stellar-nate-estimate-*`, source `meta-ad-scripts/nate-estimate-src/`). Brandon: keep the 4-hour promise spoken/captions only, lead form is the destination, use the 720p file, make both lengths. Not uploaded. Checked: caption timing against a re-transcript of the render, loudness -16 LUFS, HyperFrames check 0 errors.
- 2026-11-12 (later): Re-rendered the first Nate video from the 1080p original. Edited Nate's whiteboard estimate walkthrough (IMG_1360) into 60s and 93s cuts, vertical and square, plus a 60s second-style variant modeled on a reel Brandon likes. Brandon: show the three example prices with an example label; keep the eight-years-same-crews and we're-the-best lines. All in `meta-ad-clips/` and `Desktop/Stellar videos/`. Not uploaded.
- 2026-11-12 (later): Brandon kept both walkthrough styles and asked for a third: style 3 = style 2 plus the logo at Nate's intro and a Nashville map on the opening line (`stellar-nate-walkthrough-60s-style3-*`). Saved to `meta-ad-clips/` and `Desktop/Stellar videos/`. Not uploaded.
- 2026-11-12 (later): Edited raw clip IMG_1363 (compare your quotes apples to apples) in style 3, 58s, vertical and square. Brandon chose to keep and feature Nate's "beat it by $250" line and update the rule: the offer is now match plus beat by $250 on a true apples-to-apples written quote (CLAUDE.md, DECISIONS.md). End card: Tap below. Not uploaded.
- 2026-11-12 (later): Edited IMG_1365 (3 questions before you sign) in style 3. Wrote long-form ad copy Google Docs for the custom-estimate and compare-quotes videos. Built a new paused Meta campaign in the Stellar account (Leads, ABO, 4 ad sets at $30/day, 30 miles around Nashville, 25+, one video ad each, Form 8 attached); Brandon will update the form before turning anything on.
- 2026-11-12 (later): Edited IMG_1366 (would you spend $15,000 without knowing what you're paying for) in style 3, 42s, vertical and square. Not uploaded, not added to the new campaign.
- 2026-11-12 (later): Edited IMG_1368 (waiting another year might cost thousands; free roof inspection CTA) in style 3, 44s. Brandon: vary the graphics per video, add a quick zoom-in at the intro, keep saving to the Desktop folder; applied from this video on. Not uploaded.
- 2026-11-13: Edited IMG_1369 (does a 30-year shingle last 30 years; free inspection, photo report, free estimate) in style 3, 45s, with the intro zoom and, at Brandon's request, 26 sound effects from the bundled library. Not uploaded.
- 2026-11-13: Saved the Nate video method as the skill `stellar-video-edit` (one build script, one settings file per video, style and content rules, lessons learned). Proved it by rebuilding the 30-year-shingle video from a settings file. Brandon asked about designed marketing images for FB/IG; not started.
- 2026-11-13: Made 15 social images (5 designs x square, vertical, horizontal) from real stills of Nate: quote card, 3 questions, match and beat by $250, 30-year shingle myth, free inspection. Saved to `Desktop/Stellar videos/Marketing Images/` and `meta-ad-images/nate-social/`. Not posted.
- 2026-11-13 (later): Organized `Desktop/Stellar videos/` into numbered folders (finished reels, unfinished raw clips, edited raw clips, marketing images) with a read-me; nothing deleted. Scheduled 7 finished reels in GHL Social Planner to the Nashville Facebook Page, Tue/Thu/Sat 6 PM Central from Nov 17 to Dec 3 (Thanksgiving skipped), with captions. Updated the video skill to the new folders.
- 2026-11-16: GlassHouse research (stack, legal basis) and a 3-channel cost check with a model council (Facebook about $619 per booked inspection, Premura $231 with 0 closed, GlassHouse 0 booked). Built and published GHL workflow 2.7 (inbound webhook from GlassHouse -> contact + `glasshouse lead`/`responded`), switched the webhook on in GlassHouse's default preset, tested end to end. Found workflow 1.1 was missing Form 9; added it, and retagged 7 Facebook form leads `fb lead` by API.
- 2026-11-17: Checked GlassHouse's AI agent Jackie (one reply after a yes, then she stops; fixed goal types). At Brandon's OK added to GHL workflow 2.7: in-app alert to all users, 3-minute wait (Mon-Sat 9-6 Central), and a handoff text from Nate from (629) 356-4290; re-entry off. Tested the wait and text with the test contact.
- 2026-11-17 (later): Turned off Jackie's automated follow-ups in GlassHouse at Brandon's OK, so only Nate's GHL text follows a yes.
- 2026-11-17 (later): Checked Brandon's new GlassHouse campaign Jackson/Pennington area (follows the default preset, webhook on; offers $250 Holiday Credit, Neighbor Special, 2026 Price Lock, which are Brandon's and not on the confirmed-claims list). Reworded Nate's handoff text in workflow 2.7 to fit any offer. Brandon asked to start the voice AI sequence for FB leads who never replied: 24 such contacts; 1.4, 1.4a, 1.4b are still drafts; waiting on his go.
- 2026-11-17 (later): At Brandon's go, published workflows 1.4, 1.4a, 1.4b, switched 1.2 off, and enrolled the 24 Facebook leads who never replied or booked into the 14-day voice AI sequence (first calls Nov 18).
- 2026-11-17 (later): Edited the last 7 raw Nate clips in style 3 with the `stellar-video-edit` skill (IMG_1351 why we're different 26s, 1353 Puppy Promise 42s, 1356 same crew 52s, 1370 who installs your roof 50s, 1374 honest assessment 49s, 1376 quote challenge 40s, 1377 cheap roof ads 35s), vertical and square. Brandon: edit IMG_1377 as Nate said it (he calls $6,299 roof ads crap). Raw clips moved to the edited folder; nothing uploaded or scheduled.
- 2026-11-17 (later): Brandon asked how GlassHouse sends without opt-ins and whether to build an in-house version (per text about $0.026 on Twilio vs $0.099 in GlassHouse, but mainstream providers require opt-in). Looked in GlassHouse for Stellar's SMS registration: not shown in the app; found the GlassHouse-hosted opt-in form page for Stellar at stellarroofing.homesvc.co/preview, which is very likely the opt-in flow given to the carriers (inference).
- 2026-11-17 (later): Copied the 7 new reels to `Desktop/Stellar New Reels - Nov 17/`. Scheduled them in GHL Social Planner (Facebook Page, reels, Tue/Thu/Sat 6 PM Central, Dec 5-19) with captions from confirmed claims. Found why earlier posts were listed under Andrew Wagner (scripts took the first GHL user) and fixed both scripts to use Brandon.
- 2026-11-18: Looked at WAVV in GHL (1 paid seat, Agent role) and GHL user permissions. At Brandon's go created restricted GHL user Krystle Lao (User role, assigned data only, Contacts view only) and invited them in WAVV as Agent. No call list loaded yet; restricted login not tested.
- 2026-11-18 (later): Brandon: Krystle uses the GHL power dialer, not WAVV (he cancelled her WAVV invite; the seat is for someone else). Built and published workflow 3.1 (tag `cold list` -> assign to Krystle -> manual call task in Conversations > Manual Actions), set +1 629-356-5535 as her number, switched on her Conversations permission. Tested with the test contact and cleaned up. No list loaded; her login view and outbound caller ID not checked.
- 2026-11-18 (evening): Krystle could not see the shared smart list "Goodletsville - Cold" (4,266 contacts Brandon imported). Share was fine; the contacts had no owner and she only sees assigned contacts. Assigned all 4,266 to her by API. Not tagged `cold list` (queue stays empty). 1,588 have no phone.
- 2026-11-18 (late): At Brandon's go tagged the 2,678 cold contacts with a phone `cold list` (workflow 3.1 queued a call task for each under Krystle). The 1,588 with no phone: unassigned and tagged `cold list - no phone`, not deleted.
- 2026-11-18 (late): Brandon said to delete the 1,588 no-phone cold contacts; deleted by API after re-checking them (one-time exception to the no-hard-delete rule). 3,119 contacts remain.
- 2026-11-19: Built Krystle's cold call tracking: 8 call dispositions, pipeline Cold Calls - Krystle (7 stages), workflows 3.2 (disposition -> stage) and 3.3 (re-call after 2 days), calendar Free Roof Inspection - Krystle (cold calls) on Nate, and calendar + pipeline permissions for Krystle. Brandon: keep workflows simple. Not tested with a real call.
- 2026-11-19 (later): Added Not Called Yet stage and 2,678 cards (owner Krystle) to Cold Calls - Krystle; 3.1 now creates the card for new cold-list contacts. Built scripts/krystle-call-report/report.py (daily calls, talk time, hours, stage moves, CSV to Desktop). Krystle's first dial was 7:31 AM CT (before 8 AM). Call recording is off on her number; asked Brandon.
- 2026-11-19 (later): At Brandon's instruction turned on call recording for Krystle's number 629-356-5535 with no notice (GHL had auto-ticked a notice; unticked). Her dials use that number.
- 2026-11-19 (later): Krystle's calendar appointments changed from 30 to 60 minutes (Brandon). Original Free Roof Inspection calendar unchanged.
- 2026-11-19 (later): Cold Calls - Krystle stages renamed to match the dispositions (Follow Up, Requested Appointment, Incorrect Number) and a Voicemail stage added; workflow 3.2 got its own Voicemail trigger and branch (re-call in 2 days).

## 2026-11-19 (renters)
- Matched the cold list to the full HailTrace export and Davidson tax records; tagged 508 renters/apartments/landlords `cold list - renter`, removed them from 3.1/3.3, abandoned 482 uncalled cards. Explained email options (GHL email for opted-in leads; cold email needs separate domains, e.g. Instantly).

## 2026-11-23 (Juan Carlos, Nashville list, WAVV)
Cleaned the Nashville HailTrace tab to 18,277 verified homeowners with phones and started the GHL upload (tag `cold list - nashville`, owner Juan Carlos). Created his GHL user, gave him the paid WAVV seat, built the Nashville - Cold smart list and WAVV Call Board, put all 5 WAVV numbers in rotation on 3 lines. He loaded the first batch as a WAVV campaign. Made Nate's dropped-call message; Brandon still has to upload it to WAVV. Decided: cold email tools compared only (ListKit not used, Instantly still on hold).

## 2026-11-23 (Nashville list, Juan Carlos, WAVV)

Nashville upload finished: 18,276 of 18,277 in GHL, owned by Juan Carlos (1 row rejected). Live voicemail script written. Dialer still being sorted out; Brandon has a call with WAVV later today. Stopped at his request.

## 2026-11-23 (cold call callbacks)

Checked where callbacks go. Krystle's number rings Krystle. Juan Carlos's WAVV callbacks return to WAVV, but most end in voicemail. His 3 GHL phone calls used the main number, and one person called it back. Brandon chose WAVV only for Juan Carlos. No GHL or WAVV settings changed; no live callback tested.

## 2026-11-23 (callback hours and voicemail)

Recorded the callback greeting, added it in WAVV, and published GHL workflow 3.4 on Krystle's number for Mon-Sat 9-6 with voicemail. Main number unchanged. Live test calls still needed.

## 2026-11-23 (WAVV greeting test)

WAVV did not play the uploaded greeting on test calls to 8626, even after Main flow was switched to Team voicemail. Needs WAVV support. Krystle's GHL line still needs its live test.

## 2026-11-23 (Krystle callback test)

Brandon called Krystle's number after hours and heard Nate's greeting. Open-hours ringing still needs a test during her shift.

## 2026-11-23 (cold call report)

Published the private Cold Call Report with calls and appointments for Krystle and Juan Carlos. Live access, framing and public-page checks passed. Brandon still needs to add it to a GHL dashboard with an Embed tile.

## 2026-11-23 (timesheet speed)

Published faster login and saved call data for the timesheet. Live checks passed without a real logged-in account. The embedded report can still wait on a refresh; fix proposed.

## 2026-11-23 (embedded report speed)

Published saved-first loading for the GHL Cold Call Report. Live speed and security checks passed. Brandon still needs to confirm how it feels inside GHL.

## 2026-11-24 (call accuracy)

Published the call accuracy update: late GHL calls rechecked, 30-second calls, logged results, and no-result counts. Live numbers match raw GHL and WAVV data for Nov 23.

## 2026-11-24 (Act as on the timesheet)

- Brandon asked to log in as the callers and see what they see, with full control. Built "Act as" on team.thestellarroofing.com: admins open a caller's screen and act for them; every action logged under the admin (`team_admin_actions`, `team_edits`). 70 local checks passed; live since commit `d7ab857`. Gave GHL steps for Log in as user.

## 2026-11-24 (timesheet edit hours)
- Admin board: Edit or Add hours on every day so far, including running shifts and days with no clock-in (`e60d794`, live). Brandon asked how to adjust hours per day; the old pencil only appeared on finished shifts.

## 2026-11-24 (timesheet paid hours)
- Timesheet shows Paid, Working (from calls, 15+ min idle left out) and Clocked hours; admins can set a day's paid hours with a reason without inventing clock times (`33a19b6`, live).

## 2026-11-24 (timesheet entries)
- Entered Krystle's Thu/Fri/Mon hours (Central, matched to her calls) and moved today's clock-ins (Krystle 10 AM, Juan Carlos 8 AM CT). Done button now instant; all times labelled Central (`cc8ab0e`, live).

## 2026-11-24 (timesheet month view)
- Start dates (Juan Nov 23, Krystle Nov 19), Week/Month switch with payroll summary by work week, overtime over 40, calendar, payroll CSV, Only days worked toggle (`d49d473`, live). Caller est. pay built but off in production (`TEAM_SHOW_CALLER_PAY`).

## 2026-11-24 (timesheet straight pay)
- Pay = rate x hours, overtime/gross removed; week/month loads ~15x faster (`370f0eb`, live). Decision logged.

## 2026-11-24 (timesheet clock screen)
- Callers: Clock in for the day / Take lunch / Take a break / Clock out for the day, live Worked today, lunch/break minutes and timeline; lunch and breaks unpaid (`e10d226`, live).

## 2026-11-24 (midnight refresh, test login)
- Caller page reloads at midnight Central and on tab return (`8fecbfc`, live). Test Caller login added for Brandon's testing; remove it when he's done.

## 2026-11-24 (Antioch list)
- Antioch HailTrace list cleaned to 4,779 owner-occupied houses with phones; uploading to GHL for Krystle (`cold list - antioch`); her own WAVV board `Antioch - Cold (Krystle)` on Krystle's Group numbers. Corrected: Krystle has a WAVV seat.

## 2026-11-25 (Juan Carlos leads)
- Juan finished the old 4,700 campaign, not his list; 563 dead contacts removed from his WAVV board; ~13,400 never-called remain. Guide image made for him.

## 2026-11-27 (Nate on the timesheet)
- Added Nate Sneed (`nate.sneed`, admin) to team.thestellarroofing.com; password left for Brandon to set via Reset password.
- Then: Owner role built and published (`6e04d61`); Nate marked owner, other admins can't remove or turn him off.
- Then: Forgot password link on the timesheet (`4fa4c53`, live): requests show in Password help on the admin board.

## 2026-11-27 (Meta ads review)
- Cost per lead rose from ~$52 (early Oct) to ~$100 (Thanksgiving week); bookings from FB leads down to ~1/week. Causes: constant new campaigns (learning resets), budget jump to $135/day on the one live ad set, holiday CPMs, spend on traffic/awareness. Advice given; nothing changed in Meta.
- Same day: Custom Estimate budget to $90/day; new ad set Nate Videos Round 2 (4 videos, $60/day, starts Dec 1) published.

## 2026-11-27 (Meta budget $4,000/mo)
- Brandon: about $4,000/month. Custom Estimate $90 -> $80/day, Round 2 $60 -> $50/day (live). Round 2 ads approved. Wave 1 ($75/day budget, ~$11/day actual) and awareness (to Dec 31) still on; asked about pausing Wave 1.
- Paused 'Stellar Launch 1 — Wave 1' (campaign 52558096740301) at Brandon's OK; live read-back PAUSED. Lead spend now $130/day plus the awareness campaign (~$8/day to Dec 31).

## 2026-11-27 night (timesheet outage)
- Timesheet down: Neon Free compute quota used up (HTTP 402). Brandon upgraded Neon to Launch; Claude pushed `32393fb` (admin board polls only while visible); live checked.
- Supabase move parked: stellar-team2 created and linked to Vercel, but the DB password step was too complicated; Oregon stellar-team paused. Local db.js/pg prep left uncommitted.

## 2026-11-29 (timesheet pay rules)
- Explained paid / working / clocked hours. Built and published (`624b9e8`) quarter-hour paid hours, per-person paydays (Krystle Fri, Juan Carlos Sat, prior Mon-Sun week) and a Pay screen as the admin default. Checked live in Brandon's Chrome.
- Krystle's Fri Nov 27 shift (left open until 10 AM Sat) edited to end 6:00 PM at Brandon's OK.
- Pay weeks changed to end on the payday (Krystle Sat-Fri, Juan Carlos through Sat), pushed `2983856`, checked live.

## 2026-11-30 (Meta Round 2 early start)
- Round 2 ad set `52560516198901` start moved from Dec 1 6 AM to Nov 30 9:21 AM CT (Brandon: "can we launch those live right now"). 4 ads active. Budget reads $60/day in Meta (notes said $50); Custom Estimate $80/day.
- Brandon chose to keep Round 2 at $60/day ($140/day total).
- Made Google Sheet 'Stellar FB Leads - for Nate' (65 FB leads from GHL, 8 booked, 28 replied) with a 'What happened' dropdown and Notes for Nate. Brandon shares it.
- Nate marked up the FB leads sheet; removed his 5 colored rows (1 closed -> Won, 1 DNC, 3 he keeps). Added Krystle call/result stages to Facebook Leads, assigned the other 60 to Krystle (56 at 1st Call), took all FB leads out of the AI voice sequence 1.4. Verified by API.
- Added Nate's sheet notes as GHL contact notes (author Nate) on Krystle's 4 waiting-on leads (3 inspected/ghosted, 1 no-show); checked on each contact.

## 2026-11-30 (caller appointments sheet)
- Made the 'Stellar Booked Appointments - Callers' sheet (Nate's outcome dropdown) and GHL workflow 3.5 (draft) that adds a row when Krystle's or Juan's calendar gets a booking; tested with the test contact.
- Juan's calendar matched to Krystle's live calendar (hdAJ...), green; Krystle red. Brandon connected his Google account in GHL.
- Krystle: Antioch board cleared (4,440), board renamed Madison Area - Cold (Krystle), 7,151-contact Madison/Hermitage/Old Hickory list uploading.
- +52 duplicate from the public booking page explained; Juan's Dec 3 appointment moved to the real contact and his calendar; booking walkthrough image made.
- Discord booked-call recordings job built and tested locally (not pushed); timesheet appointment-count bug (inactive calendars) fixed in the same change.
- Fixed the other 8 +52 bookings (6 duplicates, 2 overwritten numbers); cause is the main calendar's booking link, not location.
- Discord booked-call recordings published (with address); first run succeeded. Krystle's Madison-area upload finished (7,102 new).
- Deleted the 7 +52 duplicate contacts at Brandon's instruction (checked first; each now returns not found).
- Appointments sheet columns reordered (contact first, caller last) and workflow 3.5 re-mapped/tested; Krystle's board 'mark hot' rule off and hot labels cleared; Krystle's Nov 30 duplicate booking cancelled (no notification). TODO 'Callers and bookings' added.
- Emailed WAVV rep Sage Bearnson (sage.bearnson@wavv.com, current rep; Katie Furstenau was the January AE) from Brandon's Gmail at his OK, asking for a training session (recording, roles/permissions, boards/numbers/callbacks, booking into GHL, STIR/SHAKEN ZIP 37072). Waiting on her reply.

## 2026-12-01
- Caller appointments sheet: 'Booked by' came from the contact owner, so Juan's booking of a Krystle-owned contact said Krystle. Row fixed; workflow 3.5 now branches on which calendar trigger fired and writes the caller's name as text. Saved, still published, not yet seen on a real booking.
- Flagged one Antioch household booked twice (Krystle Dec 1, Juan Dec 2).

## 2026-12-03
- Christmas offer creative: light-edited IMG_1539/1541/1543 (Nate + Santa) with a drawn 55" 4K TV box graphic; 20 image concepts in 3 sizes; ad copy. Offer: free inspection + $1,000 off + free 55" Samsung 4K TV, ends Dec 31. No Puppy Promise (Brandon). Nothing uploaded.
- Juan's Nov 30/Dec 1 timesheet fixed (overnight shift, lunch, 8 AM start); Brandon's timesheet password reset by a script he ran himself.
- Christmas TV campaign built and published live on Meta at Brandon's request: 1 campaign ($100/day), 1 ad set (Nashville 50 mi, 25+), 23 ads (3 videos + 20 images) on Form 9; all in review. Ad copy uploaded to Google Docs (Obsidian not working for Brandon).
- Switched all 27 live lead ads (23 Christmas + 4 Nate) to Form 10; mapped Form 10 fields in GHL; added Form 10 to workflow 1.1's trigger and the city to Nate's lead text.
- 2026-12-03 cold call check (read only): Nov 30-Dec 3 Juan ~7,500 dials, Krystle ~4,100. WAVV 'REJECTED' (carrier blocked) on Juan's 6 resting numbers was 21-31% before the Dec 1 swap; new numbers run 0-10% on Dec 3, Juan's 4 old ones 5-7%, Krystle's 2-9%. Juan's day total 22% -> 4%. Human answers hang up under 15s: Juan 80-87%, Krystle 52-74%. Appointments sheet: 13 caller bookings since Nov 27; Nate marked 6 bad lead, 5 no-show, 0 inspected (2 blank). Krystle has booked none since Nov 30.
- 2026-12-04: Built and published awareness campaign 52561944267901: 5 Nate videos, one ad set each, $275 lifetime each (~$10/day) to Jan 1, Nashville 30 mi, Reach. Brandon had set Christmas to $150/day and killed the Nov 12 lead campaign himself.
- 2026-12-04: Created retargeting audiences: video engaged viewers 90d (66 videos), FB Page engagers 60d, Form 10 opened / opened-not-submitted / submitted 90d. IG engagers blocked (no access to Stellar IG for audiences).
- 2026-12-04: Added FB Leads stage 'Christmas Offer Sent (Dec 4 text)' and published workflow 4.1 (tag xmas offer text -> stage + SMS). Texted the Christmas TV offer to 53 FB leads at Brandon's go: 49 delivered, 1 undelivered, 3 skipped (prior STOP).
- 2026-12-04: Added the Christmas offer FAQ to the GHL knowledge base 'Stellar Roofing' (test retrieval: strong match). Remove after Dec 31.

## 2026-12-04 (later) - newer neighborhoods off call boards
Dated each cold-list contact's neighborhood from Davidson parcel data (subdivision + median lot date). At Brandon's go removed 2015+ neighborhoods from both WAVV boards: 236 Juan, 233 Krystle, 0 failures. Contacts remain in GHL.

## 2026-12-05 - Answer Boost, Nate voicemail, new leads for Krystle
- Both WAVV boards: Answer Boost, 3 lines, 35 s ring, locked (Brandon's request; undoes Dec 1 cut to 2 lines).
- Nate cold-call voicemail made in his ElevenLabs clone; Brandon uploaded it and set it as his Outbound Voicemail. Krystle/Juan likely need to select it in their own logins.
- 6,173 new homeowners for Krystle (Hendersonville 4,487 via Sumner parcels; Brentwood/Joelton/Whites Creek 1,734 via Davidson incl. 2015+ cut), tags cold list - madison area + area tag; board New now 7,817.

## 2026-12-05 (later) - timesheet pay history
- Pay tab: one section per Mon-Sat work week, Mark this week paid, pay history with Undo (team_payments). Krystle now paid Saturdays. No past payments backfilled; Brandon marks paid weeks. LIVE (0d9fa9c, 662d088, 6a20118).

## 2026-12-05 (evening) - timesheet paid weeks list
- Paid weeks leave the cards and go to a Paid weeks list on the Pay tab (days saved, Undo). New paid-through date per caller; Krystle through Nov 27 (open period Nov 28-Dec 5), Juan through Nov 28. LIVE (154fcc7).

## 2026-12-06 - cold call review + caller registry
- Saturday report (Answer Boost: more reach per hour, not more 1 min+ calls; Juan blocks up). Transcript review findings, opener card on Desktop. Free Caller Registry submitted for 37 numbers (ID FCRFE12072026035531293).

## 2026-12-07: Facebook funnel (built locally, not live)
- Counted FB leads Nov 7-Dec 7: 55; 26 outside the core area (10 outer Middle TN, 16 not Middle TN); 4 booked, all core.
- Read Brandon's Muse mock in his Chrome; kept the layout, fixed the copy (fake 10-minute timer, invented '21-point', insurance sections, missing bonded/Goodlettsville/phone).
- Brandon decided: 10-county service area, stop mobile homes, drop stopped visitors, Christmas offer + gutters + Puppy Promise on the page.
- Built `/lp/christmas` with an 8-step qualifying form and a server-side check; tested locally incl. one test lead in GHL. Not committed, not published.
- Later: added Nate's promo video, the Trusty job gallery and real photos; swapped the Dec 31 countdown for a 10-minute per-visitor timer in a sticky top bar (honest wording: the offer itself ends Dec 31); TVs limited to 10 with 7 left (Brandon); phone stays (629) 356-4290.
- Phone pass at 375 px: shorter timer bar, ZIP field on the first screen, offer values under titles, full-width buttons, bigger tap areas. Not on a real phone. Still uncommitted, not published.
- Evening: survey answers saved to the GHL Roof Information field; GHL workflows 1.5 (text Nate + pipeline card at new stage Website Funnel Lead) and 1.5b (booked -> Appointment Booked) built as drafts; CAPI Appointment Booked workflow now also listens to the Stellar Roofing & Restorations calendar (live); Meta custom events QualifyZipPass / Disqualified and PostHog answer events added in code; 5 Christmas-funnel website audiences created in Meta; thank-you page says match + beat $250. Found 1.4/1.4a/1.4b in Draft. Site still uncommitted, not published.
- Brandon: "Yes, publish and test". Workflows 1.5 and 1.5b published; test lead enrolled in 1.5 about 65 s after submit, SMS step executed, card created at Website Funnel Lead. Delivery to Nate's phone and a booking not confirmed.
- Brandon: "Yes, publish it". Build passed; funnel files committed (`51c164b`) and pushed; `get.thestellarroofing.com/christmas` live. Live checks: pages 200, out-of-area refused, pixel PageView/FormStart/QualifyZipPass and PostHog firing. No live lead submitted; no ad set yet.
- Midday: read Christmas ad results (5 ads made all 17 leads); Meta refused a website ad set in the CBO campaign; staged a draft campaign `52562477831501` for the funnel; waiting on Brandon's budget. Recheck Meta for today's Lead event.
- Brandon: Christmas to $50/day (done, live), funnel campaign at $150/day: ad set + 5 top ads staged as a validated draft, not published. Lead event not yet visible in Meta stats.
- Brandon: "Turn it on now". Funnel campaign published: ad set $150/day + 5 ads ACTIVE, in review. Lead event still not visible in Meta stats at publish; recheck first next session.
- Brandon: "Yes, add and test". Added branch "Funnel lead, no click ID" (tag `fb-funnel-lead`, Custom Mapping off) to CAPI - Appointment Booked and CAPI - Closed Won. Test booking with the test contact: new branch ran, Meta step Success, card moved to Appointment Booked; test appointment cancelled. Meta stats not yet showing Schedule or Lead (lag). Booking confirmation shows (615) 660-2343: ask Brandon.
- Brandon: change the booking confirmation number. All 4 calendars' confirmation message used `{{contactMethod}}`, which showed (615) 660-2343; replaced with the literal (629) 356-4290 by API (read back; not seen on a live confirmation page). Brandon hit Meta error #1885760: it is the stray draft website ad set in the Dec 3 Christmas campaign; told him to Discard draft, not Publish.
- Meta stats check ~12:15 PM CT: 11 AM CT hour shows Lead 2 (1 browser + 1 server, Brandon's live test), QualifyZipPass 2, Schedule 1 (server, the fallback test booking). Tracking confirmed in Meta. Brandon discarded the stray draft ad set.
- Cold call check, Mon Dec 7 to 12:22 PM CT (2 lines) vs Sat Dec 5 (3 lines), WAVV API, active time = gaps under 15 min: Juan 268 dials/h (Sat 377), blocked 12.5% (Sat 12.5%), 2 calls 1 min+; Krystle 312 dials/h (Sat 406), blocked 3.9% (Sat 5.1%), 1 call 1 min+ by API. No caller bookings yet. Juan's 12 numbers bought Dec 1 are blocked as much as his 4 older ones (5-24% each), so advice given: don't buy more numbers yet; test Juan on Krystle's number group for a day to see if it is the numbers or his list.
- Brandon: "yes but wait till 9 pm tonight". Scheduled task `juan-board-number-group-test` set for 9 PM CT Dec 7: Juan's board -> Krystle's Group for a one-day test Dec 8 (undo: numberGroupId `01a20950-c8f9-740f-aba9-d8395844ba02` = Juan's Group). It holds if anyone dialed in the last 20 minutes. Open question to Brandon: both callers on Krystle's 10 numbers doubles their load; swap groups instead?
- Brandon: "Make it a swap". The 9 PM CT task now swaps the groups: Juan's board -> Krystle's Group, Krystle's board (`01a210d9-067b-706c-9411-53ca2931464c`) -> Juan's Group, for Dec 8 only. If the second change fails it puts Juan's board back.

- 2026-12-07 8:45 PM CT: WAVV number groups swapped by hand at Brandon's "ok make the swap" (no dials in the 46 min before): Juan's board -> Krystle's Group (10), Krystle's board -> Juan's Group (16); both read back. Scheduled task `juan-board-number-group-test` paused. Compare Dec 8 blocked % (Dec 7: Juan 12.5%, Krystle 3.9%), then swap back.
- 2026-12-07 night: 5 Christmas carousels (30 slides) made, not uploaded; 10 ungrouped WAVV numbers listed for Free Caller Registry (Brandon to submit).

- 2026-12-07 night: 5 Christmas carousels uploaded and launched live as a new campaign (`52562576659501`, $50/day, website funnel, pixel Lead). All 5 ads active / in review. Funnel campaign left at $150/day; Meta lead spend now $250/day.
- 2026-12-07 night: Brandon paused the Christmas instant-form campaign (`52561706406901`, read back PAUSED). Meta lead spend is $200/day, all to the website funnel.
- 2026-12-08 10:52 AM CT: swap test first read. Juan on Krystle's numbers 17.3% blocked (988 calls), Krystle on Juan's numbers 5.8% (276 calls). Blocking stays with Juan so far; full-day read still needed.

## 2026-12-08
- Swap test read twice (10:52 AM and midday): blocking stays with Juan; Krystle on Juan's numbers reaches about half as many live people. Swap left in place at Brandon's word.
- Timesheet: admin recovery with the setup code built and published (`2b070a2`) after Brandon and Krystle were both locked out.
- Timesheet logins loosened at Brandon's request: caller self-reset with a team code, 6-character passwords, 90-day logins (`84a148c`, `a1683b5`).
- ~2 PM CT check: callers, Meta funnel ads (1 real funnel lead, booked, for $242 across both funnel campaigns), PostHog connector key invalid.

## 2026-12-09
- Juan was nearly out of fresh leads. The Nov 17 HailTrace export has no Rutherford phones, so no new area could be built. Matched all WAVV and GHL call records against the cleaned lists and loaded the 3,548 never-dialed Antioch and Goodlettsville homeowners (2015+ neighborhoods cut) on a new WAVV board for Juan, owner changed to Juan. Swap of number groups kept at Brandon's request. Brandon to pull a new HailTrace export for Rutherford.
- Added a second lead text to Andrew (931-360-0653) in GHL workflows 1.5 and 1.1, a copy of Nate's step; both still published, read back after reload, not tested with a lead.
- 2026-12-09 evening: cleaned 2 new HailTrace files (203,797 rows -> 28,341), loaded 11,462 to a new WAVV board for Krystle (Mt Juliet + Lebanon + Hermitage) and 16,850 onto Juan's Fresh board; batch tag `cold list - hailtrace dec 9`. Juan's blocked rate fell to 2% on the fresh list. Decided: do not rotate Krystle's numbers until a full day on the new board.

- 2026-12-09 (night): Ads review Dec 7-9 (funnel $355 / 1 lead; clicks lost before page load, form too long). Built instant form draft "Form 11 - Xmas - Nashville area filter" in Business Suite with conditional logic (out of area, renters, mobile homes closed out), offer in the headline, end button to the funnel booking page. Not published; no ad, GHL or budget change.

- 2026-12-09 (night, later): Form 11 area question changed to 50 miles of Goodlettsville. The 3 Christmas lead ad sets moved from 50 mi around Nashville to 50 mi around Goodlettsville (live read-back done).

- 2026-12-09 (night, later): Booking page get.thestellarroofing.com/christmas/book published (Nate's uncut 36 s video + calendar, no Lead pixel event), commit decb02e. Form 11 draft button re-pointed to it. Form 11 still not published.

- 2026-12-09 (night, later): Form 11 published in Business Suite; mapped in GHL (5 new 'FB form - ...' text fields) and added to workflow 1.1's trigger. Ads not switched yet.

- 2026-12-09 (late night): Form 11 ads live: instant-form campaign on at $125/day with 5 ads on Form 11, funnel cut to $75/day, carousels paused. Brandon's Meta lead cap: $200/day.

- 2026-12-10: Brandon paused the website funnel ads and one instant-form ad himself; Claude only read the account. Gave an opinion on the awareness ads (no proof they lift lead ads; value is the retargeting audience). Committed older reel/cold-call-script changes (83e0c7c).
- 2026-12-10 (later): retargeting campaign for the video-viewer list staged as a Meta draft (not published) at Brandon's request; new Form 10+11 submitted exclude audience created. WAVV check for Dec 9-10: both callers at 3.0% blocked on Dec 10.
- 2026-12-11: Form 11 ads read: $180, 22 form opens, 0 leads. Built Form 12 draft (2 questions: 50 mi of Goodlettsville, house/trailer/apartment; apartment and out-of-area close; Form 10 headline; booking page ending). Not published. Lead supply checked: Juan ~8 days, Krystle ~3.5 days.
- 2026-12-11 (later): Form 12 published (id 4482518048669552), mapped in GHL, added to workflow 1.1 trigger. No ad switched yet.
- 2026-12-11 (later): 4 live instant-form ads switched to Form 12 (in review); retargeting draft ads re-pointed to Form 12, still unpublished.
- 2026-12-11 (later): retargeting campaign published at $25/day on Form 12. Daily Meta spend as set: $150 leads + ~$58 awareness.

## 2026-12-13
- AEO for ChatGPT: checked AI crawlers can read the live site (they can). Built locally, not committed: FAQ answers in the HTML, schema founder/sameAs/logo, About facts table, /llms.txt, 2 extra Q&As on 5 city pages, removed two unconfirmed response-time answers and a "based in Nashville" line. Build passed. Told Brandon reviews and listings (Bing Places, Yelp, BBB) matter more than site changes.
- 2026-12-14: AEO changes pushed live (commit 0024066) at Brandon's go; live pages checked as ChatGPT's crawler.
- 2026-12-14: Callers check (Dec 8-12: Juan 5 appointments, Krystle 2; Saturday blocked 21% / 17%). Moved the 10 ungrouped WAVV numbers into Krystle's Group (Juan dials from it; now 20).
- 2026-12-14: Checked Alfred's (Meta AI agent) $6,299 campaign end to end; added its form to GHL workflow 1.1 (was missing, so no lead texts). Open: Audience Network on, Christmas booking page for $6,299 leads, unconfirmed copy claims, $225/day vs $200 cap.
- 2026-12-14 (later): Booking page shows the Christmas video/fine print only to xmas UTM links ($6,299 leads see a neutral page); Audience Network off in both $6,299 ad sets; Brandon approved the spend, copy, price and no-exclusion points. Note for Alfred in CLAUDE-CHANGES-TO-6299-CAMPAIGN.md.
- 2026-12-15: Board check: Krystle ~2K never-called left, Juan ~12.7K; HailTrace files used up; Brandon pulling a new export.
- 2026-12-15 (later): New HailTrace export cleaned to 9,428 never-called homeowners; Krystle 5,182 (Springfield area, board renamed), Juan 4,246 (Cheatham/Goodlettsville area); 9,422 created in GHL, 0 errors.
- 2026-12-17: Caller check (Dec 14-16: 3 appointments). Krystle's board now dials Uncontacted too; 9 rested numbers back in Juan's Group (25), which Krystle dials. Juan's 8-8:30 AM blocked spike (69%) cleared after 8:30.
- 2026-12-17: The 10 Dec 7 WAVV numbers submitted to Free Caller Registry; TNS confirmed 9:11 AM CT.
