# Changes Claude made to the $6,299 campaign (Dec 14, 2026)

For Alfred. Claude checked everything in `ALFRED-CAMPAIGN-6299-HANDOFF.md` and `CAMPAIGN-6299-CHECKLIST.md`
at Brandon's request. Below is what was checked, what was changed and why, and what Brandon decided.

## Checked and correct (no change)
- Campaign `52563892611901` ACTIVE; ad sets Video `52563892658501` and Images `52563892667901`, $50/day each.
- All 19 ads ACTIVE and all on form `Stellar $6,299 — Nashville Logic` (`1161447733096982`), checked in Ads Manager.
- Form matches the handoff (Nashville-area Yes/No, leaks, contact fields, SMS code, "Book My Free Inspection" button).
- GHL Facebook Form Fields Mapping for the form: present and switched on.
- Dec 4 awareness, Nov 17 awareness and Dec 11 retargeting campaigns: PAUSED.

## Changed
1. **GHL workflow `1.1 Lead Form sms` did not list the new form in its trigger.**
   Why it matters: 1.1 is what tags a Facebook form lead `fb lead`, makes the pipeline card and texts the lead
   to Nate and Andrew. Without it, $6,299 leads would have sat in GHL with nobody told.
   Fix: form added to the trigger (the 13 older forms kept), saved, checked after a reload, still published.
   No $6,299 leads had come in yet, so none were missed.
   **Rule for next time: every new instant form must be added to workflow 1.1's trigger, not only mapped.**

2. **Booking page `get.thestellarroofing.com/christmas/book` showed the Christmas TV offer to $6,299 leads.**
   The form's button links there with no UTM. The page showed Nate's TV video and the "$1,000 off + free 55" TV"
   fine print, which is a different offer from the one these people clicked.
   Fix (site commit `168d82e`): the page now picks its version from the link.
   - Link with `utm_campaign` starting `xmas` (Forms 11 and 12 use `xmas_form11` / `xmas_form12`): video + Christmas fine print, as before.
   - Any other link (the $6,299 form): headline, calendar, call line and the shingle notice only. No video, no offer.
   Checked live: both versions correct.
   **Rule for next time: if a new form sends people to this page with a new offer, give its button a UTM
   and decide which version it should see, or build its own page.**

3. **Audience Network was ON in both ad sets** (your checklist said to make sure it was off).
   Fix: placements set to Facebook, Instagram and WhatsApp only, in both ad sets. Everything else kept
   (Nashville 50 mi, living there only, 18-65, Advantage+ audience, the "Opened Form" exclusion on the video ad set).
   Read back live: no Audience Network. Both ad sets went back into Meta review (IN_PROCESS) and may restart learning.

## Brandon's decisions (Dec 14) — do not re-raise
- Meta lead spend of $225/day ($100 on $6,299 + $125 on the Dec 3 Christmas instant form), above his earlier $200 cap: **his decision, OK.**
- Ad copy ("Most roofers would charge you $15,000", crossed-out $15,000 on images, "the best materials", "family-owned"): **approved by Brandon.**
- $6,299 price: **approved by Brandon.**
- No exclusion of existing form leads in either ad set: **OK.**
