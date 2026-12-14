# Alfred — Stellar Roofing $6,299 Campaign Handoff

Written by Alfred (Brandon's Muse) on Dec 14, 2026, so Claude Code has the full state of the $6,299 Meta ads campaign. Brandon directed every decision below in the Stellar Roofing chat on Dec 13–14, 2026.

Full build checklist: `CAMPAIGN-6299-CHECKLIST.md` (pushed alongside this file).

## Status at a glance

- **Creatives: DONE and LOCKED by Brandon** ("they are good now", Dec 14). 18 images, all carrying the same offer. Do not change them without Brandon's say-so.
- **Ad copy: SETTLED.** Video ad 1's exact copy with the "/month" removed (verbatim text below).
- **Lead form: DONE Dec 14.** Duplicate built in Ads Manager with Nashville conditional logic — "Stellar $6,299 — Nashville Logic", form ID 1161447733096982, Active in the Instant Forms library, not attached to any ad yet.
- **Campaign: NOT built yet.** Nothing exists in the ad account for this campaign. Build happens only on Brandon's explicit go, and it gets built PAUSED for his final look. Do not launch or build it unprompted.
- **Open item:** Nate Sneed has not yet confirmed on record that he will honor $6,299, or whether there is a size limit on "starting at." Brandon is aware; it is his call to close.

## The offer (consistent across every creative)

- New roof **starting at $6,299**
- **FREE gutters** with a replacement
- **FREE inspection**
- Anchor framing on two images: $15,000 crossed out → $6,299 → FREE inspection
- NOT in the offer (removed at Brandon's direction Dec 14 — do not re-add): insurance-paid language, "no money out of pocket," "0% interest for 25 months," price-match guarantee and free TV in the ad copy (Brandon named those on Dec 13, then settled on Video ad 1's copy as-is on Dec 14, which does not include them)

## Creatives (Canva, all committed and verified)

- Price Cards (6): https://www.canva.com/d/NafikYPx7TC8qbB — design ID DAHdtwYUpds
- Homeowner Ads (5): https://www.canva.com/d/Vosr8ZqS7VroVtk — design ID DAHdt4bp5lo
- Offer Ads (4): https://www.canva.com/d/0w2t5nwQqoVF8tx — design ID DAHdt2l-HJs
- Chat Bubbles, recreated with the $6,299 offer: https://www.canva.com/d/Nx9xFLCTGvej9aa — design ID DAHdt541DkQ
- Install Photo, recreated with the $6,299 offer: https://www.canva.com/d/5xBivx5x-uR2rW4 — design ID DAHdtxaaoLA
- Plus the existing "SAVE THOUSANDS / FREE GUTTERS INCLUDED" sign photo already in the ad library (no price on it).
- OUT of the campaign, per Brandon: the original chat bubbles ad (Puppy Promise), the original "$3,000 Less Than Competitors" image, and the Puppy Promise video.

## Final ad copy (use verbatim for the video ad and all 18 image ads)

Headline: **Starting at $6,299 + FREE Gutters?**

Primary text:

> I know what you're thinking.
>
> "$6,299 for a roof AND free gutters? That's impossible."
>
> Most roofers would charge you $15,000...
>
> And that's just for the roof.
>
> So, how do we do it?
>
> It's simple, really.
>
> We're a small, family-owned business with a tight-knit crew.
>
> We don't have a fancy office, a fleet of shiny new trucks, or a massive advertising budget.
>
> We don't waste money on things that don't add value to your roof.
>
> And because we save...
>
> YOU save.
>
> We give you a top-quality roof, the best materials, and expert installation...
>
> ...plus FREE gutters to protect your home even more...
>
> ...all starting at just $6,299.
>
> It's not a gimmick.
>
> It's just a smarter way of doing business.
>
> My name is Nate and I am with Stellar Roofing and Restorations.
>
> Click below and let's talk.

Source: creative 4375286022782727, ad "Video ad 1" (52553063932501), campaign "Leads || Oct. 27th 2026 || ABO" (52553063932101). Only change from the original: the two "/month" mentions removed at Brandon's approval (Dec 14), so the copy matches the images.

## Lead form

Spec (Brandon, Dec 14): duplicate the instant form attached to Video ad 1, keep everything the same, with these changes:

- Duplicate named **"Stellar $6,299 — Nashville Logic"**
- Question typo fixed: "Are you in the Nashville area?"
- Conditional logic on that question:
  - **No** → disqualified; skip the rest; end card thanks them and sends them to the website (https://thestellarroofing.com)
  - **Yes** → continue the form; final end card pushes booking a free inspection appointment, button → https://get.thestellarroofing.com/christmas/book
- The Meta Ads API/CLI has no lead-form tools, so the duplicate was built in Ads Manager in Brandon's Chrome (he explicitly invited that route on Dec 14).

FORM RESULT (built Dec 14, 2026, 11:11 AM ET, in Brandon's Chrome at his explicit invitation):

- New form: **"Stellar $6,299 — Nashville Logic"**, ID **1161447733096982**, Active in the Instant Forms library, 0 leads.
- Source: duplicate of "Form 6 - 6299+Free Gutters - Var 1" (Oct 27, 2026, 21 leads) — the original was NOT edited and is still Active.
- Q1 reads "Are you in the Nashville area?" (typo fixed), Yes/No kept.
- Logic: Yes → Q2 "Do you notice any leaks or damage?" → remaining questions/contact info → leads end page: "Thanks, you're all set." / "You can schedule a free roof inspection below or visit our website." with button **Book My Free Inspection** → https://get.thestellarroofing.com/christmas/book
- No → end page for non-leads: "Thanks for your interest!" / "Based on your answers, this might not be the best fit for you. Check out our website to see what else we offer." / "Your response won't be sent to Stellar Roofing Nashville." with button **Visit Website** → https://thestellarroofing.com
- Intro, headline, Q2, contact fields and privacy policy unchanged from the original.
- One Meta-forced side effect: conditional logic cannot run while "Prioritize higher-quality leads" is on, so that toggle is OFF on Q1/Q2 in the duplicate and the original Preferred/Non-preferred answer tags are gone — the Yes/No branching does the filtering instead.
- Nothing was published: the new form is not attached to any ad, and the ad draft used during creation was discarded.

## Campaign build spec (when Brandon gives the go — build PAUSED)

- Ad account: 1324812369421225 "Stellar Roofing and Restorations"; Page: Stellar Roofing Nashville (1237315586131091)
- One campaign, Leads objective, instant form (the duplicated form above), $100/day total
- Ad set 1 — Video, $50/day ABO: only Video ad 1 (the $6,299 Nate video, video ID 1518366953397200)
- Ad set 2 — Images, $50/day ABO: the 18 images above
- Targeting: Nashville/Goodlettsville 50-mile, "living in" only ("recently in" OFF — the out-of-area fix), homeowners with a quote in hand who think it is too high
- Verify before launch: Audience Network off at account level; test lead lands in the Stellar HighLevel sub-account (location 5Tm0puTu21j1uly45lB0); 5-minute follow-up text live
- Judging: 7 days untouched; blended cost per lead per ad set; target $50/lead; Brandon's cap is $300 per appointment ($350 high intent)
- Existing Christmas campaigns stay untouched: Dec 3 form campaign $125/day, Dec 11 retargeting $25/day. This campaign adds $100/day on top.

## Account state snapshot (pulled Dec 14, 2026, ~10:42 AM ET)

Active: Dec 3 Christmas form $125/day · Dec 11 retargeting $25/day · Dec 4 awareness (5 ad sets × $275 lifetime, through Jan 1) · Nov 17 awareness ($350 lifetime, through Dec 31). Everything else paused.
