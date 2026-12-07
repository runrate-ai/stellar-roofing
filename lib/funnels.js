// PPC funnel variations — one per Google Ads ad group.
//
// Market is Nashville / Middle Tennessee only. Boise is a separate location
// with no paid campaign.
//
// Each ad group gets a page whose hero answers the search that produced the
// click. Keyword research (Aug 2026) put replacement intent at only ~9% of
// campaign volume, so the free-gutters offer belongs on the replacement page
// and nowhere else — repair searchers don't want a new roof.
//
// Adding a variation: add an entry here. The route, sitemap exclusion, and
// subdomain rewrite all pick it up automatically.

export const PRICE_MATCH_FINE_PRINT =
  'Price match guarantee requires a comparable written estimate from a licensed and insured Tennessee roofing contractor for the same scope of work and materials, presented before your contract is signed; Stellar Roofing & Restorations reserves the right to verify any estimate submitted. Offer subject to change or withdrawal at any time.';

export const GUTTERS_FINE_PRINT =
  'Free gutters offer applies to complete retail (non-insurance) roof replacements only and covers standard 6" seamless aluminum gutters on the replaced roof sections; it cannot be combined with other offers or discounts. ';

// Partner: Dog Oasis, 812 Meadowlark Lane, Goodlettsville (daycare Mon–Sat;
// grooming/baths Tue–Sat). Value up to $150. Wording updated 2026-10-14 to match
// Nate's description in the promo video ("The Stellar Puppy Promise"): Stellar
// picks the dog up, a day of play, then bath, teeth, ears, nails, and the dog
// comes home clean.
const DOG_DAY_FINE_PRINT =
  'The Stellar Puppy Promise applies to complete retail (non-insurance) roof replacements: on your installation day we pick up one dog, take them to Dog Oasis, 812 Meadowlark Lane, Goodlettsville, TN, for a day of play and a spa treatment (bath, teeth brushed, ears cleaned, nails buffed), and bring them home. Booked and paid for by Stellar Roofing & Restorations (value up to $150). Baths are available Tuesday through Saturday. Subject to Dog Oasis availability and its vaccination and temperament requirements. ';

const DOG_DAY_CARD = {
  icon: 'PawPrint',
  accent: 'cta',
  title: 'The Stellar Puppy Promise: Your Dog Gets a Spa Day.',
  body: "A tear-off means hours of hammering and strangers in the yard, and most dogs hate it. So on install day we pick up your dog and take them to Dog Oasis in Goodlettsville for a day of play, then a bath, teeth brushed, ears cleaned, and nails buffed. We pay for it. You come home to a new roof and a dog that's clean and better than when you left.",
  bullets: ['We pick your dog up on install day', 'A day of play, then a full spa treatment', 'Booked and paid for by us'],
};

// Christmas 2026 offer (Brandon + Nate, 2026-12-03). The qualifying terms are
// confirmed with the written estimate; don't add detail Nate hasn't given.
// On the Facebook funnel page the gutters and Puppy Promise sit beside the
// Christmas offer (Brandon, 2026-12-07), so this text does not repeat the
// "cannot be combined" line from GUTTERS_FINE_PRINT.
export const CHRISTMAS_FINE_PRINT =
  '$1,000 off and a free 55" 4K TV with a qualifying roof replacement. Qualifying details are confirmed with your written estimate. The free TV is limited to 10 TVs in total, while they last. Offer ends 12/31/2026. Samsung is a trademark of Samsung Electronics; Stellar Roofing & Restorations is not affiliated with Samsung. ' +
  'Free gutters apply to complete retail (non-insurance) roof replacements only and cover standard 6" seamless aluminum gutters on the replaced roof sections. ' +
  DOG_DAY_FINE_PRINT +
  'Stellar Roofing & Restorations is an independent contractor and is not an affiliate of Owens Corning Roofing and Asphalt, LLC or its affiliated companies, or of GAF. Offers subject to change or withdrawal at any time.';

const INSURANCE_FINE_PRINT =
  ' Stellar Roofing & Restorations is a licensed roofing contractor, not a public adjuster or insurance representative. We document damage, provide a detailed written estimate, and can meet your insurance adjuster at the property. We do not file, negotiate, or adjust claims on your behalf, and we cannot guarantee any claim outcome. Coverage decisions rest with your insurer.';

const DEFAULT_STEPS = [
  {
    icon: 'ClipboardCheck',
    title: 'Tell Us About Your Roof',
    desc: "Fill out the short form or call us. We'll confirm we service your area and book a time that works for you.",
  },
  {
    icon: 'SearchCheck',
    title: 'Get Your Free Inspection',
    desc: 'We physically get on the roof — not a drive-by. You get photos of everything we find and a straight answer about its condition.',
  },
  {
    icon: 'HardHat',
    title: 'Get Your Written Estimate',
    desc: 'A clear price with no surprise line items. Approve it and we schedule the work — no pressure either way.',
  },
];

export const funnels = {
  // ── Generic contractor-hire + comparison searches ──────────────
  // "roofers near me", "roof companies near me", "best roofers near me"
  // ~65% of campaign volume. No service assumed, so the offer stays broad.
  'nashville-roofing': {
    slug: 'nashville-roofing',
    adGroup: 'Generic Hire + Comparison',
    meta: {
      title: 'Nashville Roofing Company | Free Inspection + Price Match Guarantee',
      description:
        "Licensed, insured, locally owned Nashville roofers. Free inspection, lifetime warranty, and we'll match any comparable written quote. Call (629) 356-4290.",
    },
    eyebrow: 'Nashville & Middle Tennessee',
    headline: {
      before: 'Need a Roofer in Nashville? ',
      highlight: "We'll Match Any Written Quote",
      after: ' — And the Inspection Is Free.',
    },
    subhead:
      "Locally owned, licensed and insured, with a lifetime warranty on every roof we install. Get your other quotes — then bring us the best one.",
    pillars: [
      { icon: 'TrendingDown', title: 'Price Match Guarantee', desc: 'Bring any comparable written quote' },
      { icon: 'SearchCheck', title: 'Free Inspection', desc: 'On the roof, photographed, no obligation' },
    ],
    ctaLabel: 'Get My Free Inspection →',
    offer: {
      heading: 'Three Reasons to Call Us First',
      subhead:
        'Most roofing companies make you choose between a fair price and quality work. We took that decision off the table.',
      cards: [
        {
          icon: 'TrendingDown',
          accent: 'primary',
          title: "We'll Match Any Written Quote",
          body: "Get your other estimates. Seriously. Then bring us the written quote and we'll match it, apples to apples, on the same scope and materials — while still backing the job with our lifetime warranty. You should never have to pay more to work with the better crew.",
          bullets: ['Bring any written estimate', 'Same scope, same materials, same price', 'Lifetime warranty still included'],
        },
        {
          icon: 'SearchCheck',
          accent: 'cta',
          title: 'A Free Inspection That Tells You the Truth',
          body: "Our inspectors get on the roof and document what's actually there. If your roof has years left, we'll tell you that and walk away. We'd rather earn your call in three years than sell you something you don't need today.",
          bullets: ['Full photo documentation', 'Honest condition assessment', 'Zero obligation, zero pressure'],
        },
        {
          icon: 'Gift',
          accent: 'primary',
          title: 'New Roof? It Comes With Extras.',
          body: "Replace your roof with us and you also get brand-new seamless gutters at no charge, plus The Stellar Puppy Promise: we pick up your dog and take them to Dog Oasis in Goodlettsville for a spa day while the crew works.",
          bullets: ['Free 6" seamless gutters', 'The Stellar Puppy Promise: a dog spa day', 'Lifetime workmanship warranty'],
        },
      ],
    },
    closing: {
      heading: "Ready for a Roof That's Out of This World?",
      body: "Free inspection, a price we'll match against any written quote, and a lifetime warranty behind the work.",
    },
    steps: DEFAULT_STEPS,
    finePrint: PRICE_MATCH_FINE_PRINT + ' ' + GUTTERS_FINE_PRINT + DOG_DAY_FINE_PRINT,
  },

  // ── Replacement intent ─────────────────────────────────────────
  // "roof replacement near me", "roof installers near me"
  // The only variation where the free-gutters offer applies.
  'roof-replacement': {
    slug: 'roof-replacement',
    adGroup: 'Roof Replacement',
    meta: {
      title: 'Free Gutters With Your New Roof | Nashville Roof Replacement',
      description:
        "Replacing your Nashville roof? Free seamless gutters, the Stellar Puppy Promise (a spa day for your dog on install day), and we'll match any written quote. Call (629) 356-4290.",
    },
    eyebrow: 'New Roof Offer · Nashville Homeowners',
    headline: {
      before: 'Need a New Roof in Nashville? ',
      highlight: 'Get Free Gutters',
      after: " — And We'll Match Any Written Quote.",
    },
    subhead:
      "Free inspection, honest pricing, and a lifetime warranty. And while we tear off the old roof, we take your dog to Dog Oasis for a spa day: the Stellar Puppy Promise, on us.",
    pillars: [
      { icon: 'Gift', title: 'Free Gutters', desc: 'With every full roof replacement' },
      { icon: 'TrendingDown', title: 'Price Match Guarantee', desc: 'Bring any comparable written quote' },
      { icon: 'PawPrint', title: 'Stellar Puppy Promise', desc: 'We take your dog for a spa day on install day' },
      { icon: 'Home', title: 'Metal Roofing Too', desc: 'We install all types of metal roofing' },
    ],
    ctaLabel: 'Claim My Free Gutters →',
    formHeading: 'Get Your Free Estimate + Free Gutters',
    submitLabel: 'Claim My Free Gutters',
    offer: {
      heading: 'Everything You Get With a New Roof',
      subhead:
        'Most roofing companies make you choose between a fair price and quality work. We took that decision off the table, then added a couple of extras.',
      cards: [
        {
          icon: 'Gift',
          accent: 'cta',
          title: 'Free Gutters, Fully Installed',
          body: "Replace your roof with us and we'll install brand-new seamless aluminum gutters at no charge. Not a discount, not a rebate — included. New gutters protect the roof you just paid for, so it never made sense to us to sell them separately.",
          bullets: ['6" seamless aluminum', 'Professionally installed by our crew', 'No hidden add-on fees'],
        },
        {
          icon: 'TrendingDown',
          accent: 'primary',
          title: "We'll Match Any Written Quote",
          body: "Get your other estimates. Seriously. Then bring us the written quote and we'll match it, apples to apples, on the same scope and materials — while still backing the job with our lifetime warranty. You should never have to pay more to work with the better crew.",
          bullets: ['Bring any written estimate', 'Same scope, same materials, same price', 'Lifetime warranty still included'],
        },
        DOG_DAY_CARD,
      ],
    },
    closing: {
      heading: "Ready for a Roof That's Out of This World?",
      body: "Free inspection, free gutters, a spa day for your dog on install day, and we'll match any written quote.",
    },
    steps: [
      DEFAULT_STEPS[0],
      DEFAULT_STEPS[1],
      {
        icon: 'HardHat',
        title: 'Get Your Price — And Free Gutters',
        desc: 'A clear written estimate with no surprise line items. Approve it and we schedule the work, gutters included.',
      },
    ],
    finePrint: GUTTERS_FINE_PRINT + DOG_DAY_FINE_PRINT + PRICE_MATCH_FINE_PRINT,
  },

  // ── Repair & leak intent ───────────────────────────────────────
  // "roof repair near me", "roof leak repair", "fix roof leak"
  // ~23% of volume. Deliberately no gutters offer — these searchers do not
  // want a replacement, and leading with one reads as an upsell.
  'roof-repair': {
    slug: 'roof-repair',
    adGroup: 'Roof Repair & Leaks',
    meta: {
      title: 'Roof Leak Repair Nashville TN | Free Inspection | Stellar Roofing',
      description:
        "Roof leak or storm damage in Nashville? We repair what's broken and won't push a replacement you don't need. Free inspection. Call (629) 356-4290.",
    },
    eyebrow: 'Nashville & Middle Tennessee',
    headline: {
      before: 'Roof Leaking in Nashville? ',
      highlight: "We'll Fix It — Not Upsell You.",
      after: '',
    },
    subhead:
      "If your roof needs a repair, we'll repair it. If it genuinely needs replacing, we'll show you the photos and let you decide. Free inspection either way.",
    pillars: [
      { icon: 'Wrench', title: 'Repairs Done Right', desc: "We fix what's broken, not what sells" },
      { icon: 'SearchCheck', title: 'Free Inspection', desc: 'Photographed, with an honest answer' },
    ],
    ctaLabel: 'Get My Free Inspection →',
    offer: {
      heading: 'Why Homeowners Call Us for Repairs',
      subhead:
        "Plenty of roofing companies treat every leak as a replacement lead. We don't — and it's the main reason people call us back.",
      cards: [
        {
          icon: 'Wrench',
          accent: 'primary',
          title: "We Repair. We Don't Upsell.",
          body: "Most leaks are a flashing problem, a pipe boot, or a handful of shingles — not a $20,000 roof. We'll tell you when a repair is the right call, do it properly, and leave. If the roof really is past saving, you'll see the photos that prove it.",
          bullets: ['Leaks, flashing, boots, and shingle damage', 'Photo evidence before and after', 'No replacement pitch unless you need one'],
        },
        {
          icon: 'AlertTriangle',
          accent: 'cta',
          title: 'Active Leak? Tell Us on the Form.',
          body: "Water coming into the house moves to the front of our schedule. Flag it when you reach out — or just call, which is faster — and we'll get someone out to stop the damage before it reaches your drywall and insulation.",
          bullets: ['Active leaks prioritized', 'Temporary protection when needed', 'Licensed and insured crews'],
        },
      ],
    },
    closing: {
      heading: "Let's Get That Leak Stopped",
      body: "Free inspection, honest assessment, and a repair crew that won't try to sell you a roof you don't need.",
    },
    steps: [
      {
        icon: 'ClipboardCheck',
        title: 'Tell Us What You Are Seeing',
        desc: 'Ceiling stain, missing shingles, active drip — whatever it is, tell us on the form or over the phone.',
      },
      {
        icon: 'SearchCheck',
        title: 'We Find the Actual Source',
        desc: "Leaks rarely start where they show up inside. We get on the roof and trace it back to the real cause, then photograph it.",
      },
      {
        icon: 'Wrench',
        title: 'We Fix It — and Show You',
        desc: 'A written price before we start, and photos of the finished repair when we are done.',
      },
    ],
    finePrint: PRICE_MATCH_FINE_PRINT,
  },

  // ── Storm & hail intent ────────────────────────────────────────
  // "roof hail damage", "storm damage roofing" — cheapest CPCs on the list.
  // Copy is scoped carefully: contractors are not public adjusters in TN.
  'storm-damage': {
    slug: 'storm-damage',
    adGroup: 'Storm & Hail Damage',
    meta: {
      title: 'Storm & Hail Damage Roof Repair Nashville TN | Free Assessment',
      description:
        'Hail or wind damage to your Nashville roof? Free damage assessment with full photo documentation, and we can meet your adjuster on site. Call (629) 356-4290.',
    },
    eyebrow: 'Storm & Hail Damage — Middle Tennessee',
    headline: {
      before: 'Storm Damage in Nashville? ',
      highlight: 'Find Out Before Your Claim Window Closes.',
      after: '',
    },
    subhead:
      "Hail and wind damage often isn't visible from the ground — and most insurance policies have a filing deadline. Get a free, documented assessment while you still have options.",
    pillars: [
      { icon: 'CloudLightning', title: 'Free Damage Assessment', desc: 'Full photo documentation' },
      { icon: 'FileCheck', title: 'Adjuster Meet-Ups', desc: "We'll be there when they inspect" },
    ],
    ctaLabel: 'Check My Roof for Storm Damage →',
    offer: {
      heading: 'What We Actually Do for Storm Damage',
      subhead:
        "Storm work attracts a lot of out-of-town crews making big promises. Here's exactly what we do and don't do.",
      cards: [
        {
          icon: 'CloudLightning',
          accent: 'primary',
          title: 'We Document the Damage Properly',
          body: "Hail bruising and wind creasing are easy to miss and easy to dismiss. We get on the roof, mark and photograph every impact, and give you a detailed written estimate of what it takes to make it right.",
          bullets: ['Hail, wind, and debris damage', 'Marked and photographed test squares', 'Detailed written scope and estimate'],
        },
        {
          icon: 'FileCheck',
          accent: 'cta',
          title: 'We Can Meet Your Adjuster On Site',
          body: "When your insurer sends an adjuster, we can be there with our documentation so nothing gets overlooked. We're a roofing contractor, not a public adjuster — we don't file or negotiate your claim, but we make sure the damage is properly presented.",
          bullets: ['On-site during the adjuster visit', 'Our documentation shared directly', 'Repairs handled once your claim settles'],
        },
      ],
    },
    closing: {
      heading: "Don't Let the Claim Window Close",
      body: 'Free assessment, full documentation, and a local crew that will still be here next season.',
    },
    steps: [
      {
        icon: 'ClipboardCheck',
        title: 'Tell Us When the Storm Hit',
        desc: 'Even a rough date helps — insurers tie claims to specific weather events in your area.',
      },
      {
        icon: 'SearchCheck',
        title: 'We Assess and Document',
        desc: 'On the roof, marking and photographing hail strikes and wind damage, with a written scope of what it takes to repair.',
      },
      {
        icon: 'HardHat',
        title: 'We Repair Once You Are Ready',
        desc: 'Whether it goes through insurance or not, the work is backed by our warranty and done by our own crews.',
      },
    ],
    finePrint: PRICE_MATCH_FINE_PRINT + INSURANCE_FINE_PRINT,
  },

  // ── Facebook / Instagram ads: Christmas offer, qualifying form ──
  // Built 2026-12-07 to replace Meta instant forms. `layout: 'christmas'`
  // renders components/funnel/ChristmasFunnel.jsx; `qualify: true` makes the
  // API accept only in-area homeowners (lib/serviceArea.js). Take this page
  // down (or swap the offer) after `deadline`.
  christmas: {
    slug: 'christmas',
    layout: 'christmas',
    qualify: true,
    adGroup: 'Facebook Christmas Offer',
    deadline: '2027-01-01T00:00:00-06:00',
    // Brandon, 2026-12-07: only 10 TVs are being given away; 3 are gone. Lower
    // `tvsLeft` each time one goes out (ask Brandon for the count; never guess).
    tvsTotal: 10,
    tvsLeft: 7,
    meta: {
      title: '$1,000 Off a New Roof + Free 55" 4K TV | Stellar Roofing Christmas Offer',
      description:
        'Christmas offer for Nashville-area homeowners: $1,000 off a roof replacement plus a free 55" Samsung 4K TV with a qualifying replacement. Starts with a free inspection. Ends 12/31/2026.',
    },
    finePrint: CHRISTMAS_FINE_PRINT,
  },
};

// Served at the bare subdomain root.
export const DEFAULT_FUNNEL_SLUG = 'nashville-roofing';

export const funnelSlugs = Object.keys(funnels);
export const getFunnel = slug => funnels[slug] || null;
