import Image from 'next/image';
import { Phone, CheckCircle2, Star } from 'lucide-react';
import FunnelFooter from './FunnelFooter';
import QualifyForm from './QualifyForm';
import CallLink from './CallLink';
import VisitorTimer from './VisitorTimer';
import PromoVideo from '../PromoVideo';
import { ProjectGalleryEmbed } from '../TrustyEmbed';
import config from '../../lib/config';
import { SERVICE_COUNTIES } from '../../lib/serviceArea';

// Facebook-ad landing page for the Christmas 2026 offer. Layout follows the
// "Stellar Roofing Funnel Mock" Brandon shared (2026-12-07); copy uses only
// confirmed claims (see CLAUDE.md). The top bar is a 10-minute per-visitor timer (Brandon, 2026-12-07) worded as a nudge; it never says the offer expires at zero.
// No insurance / claims sections here: the gutters and Puppy Promise are
// retail-only and must not sit beside insurance wording.

const nashville = config.locations.nashville;

const CHECKLIST = [
  ['The inspection is free.', 'So is the written estimate. No obligation either way.'],
  ['We get on the roof.', "Not a drive-by. A lot of damage can't be seen from the driveway."],
  ['You get photos.', 'We photograph what we find so you can see it for yourself.'],
  ['Need a new roof?', '$1,000 off plus a free 55" Samsung 4K TV with a qualifying replacement.'],
  ['Only need a repair?', "We'll tell you, and quote the repair instead."],
];

const SIGNS = [
  ['Granules in your gutters', 'grit washing off means the shingles are wearing out.'],
  ['Curling or lifted edges', 'wind gets under them first, then water does.'],
  ['Missing shingles or dark patches after a storm', 'worth a closer look from on the roof.'],
  ['A stain on the ceiling', 'by the time you see it, water has been getting in for a while.'],
  ['A roof 15 years old or more', "that's when regular inspections start to matter."],
];

const stack = (tvsLeft, tvsTotal) => [
  { title: 'Free Roof Inspection', body: 'We get on the roof and check it top to bottom.', value: 'Free' },
  { title: 'Photos of What We Find', body: 'Every problem area photographed, so you can see exactly what we see.', value: 'Free' },
  { title: 'Written Estimate', body: 'A clear written price for the repair or the replacement, whichever your roof needs.', value: 'Free' },
  { tag: 'Christmas bonus #1', title: '$1,000 Off a New Roof', body: 'With a qualifying roof replacement. Ends December 31, 2026.', value: 'Ends Dec 31', bonus: true },
  { tag: 'Christmas bonus #2', title: 'Free 55" Samsung 4K TV', body: `With a qualifying roof replacement. We're only giving away ${tvsTotal}, and ${tvsLeft} are left.`, value: `${tvsLeft} of ${tvsTotal} left`, bonus: true },
  { tag: 'Bonus #3', title: 'Free Gutters With a New Roof', body: 'New 6" seamless gutters at no charge on retail (non-insurance) roof replacements.', value: 'Retail replacements', bonus: true },
  { tag: 'Bonus #4', title: 'The Stellar Puppy Promise', body: 'On install day we take your dog to Dog Oasis in Goodlettsville for a day of play and a spa treatment. Retail (non-insurance) replacements.', value: 'Retail replacements', bonus: true },
  { title: 'Lifetime Workmanship Warranty', body: 'On every roof replacement we install.', value: 'Included' },
];

const STEPS = [
  ['Answer a few questions', 'Start with your ZIP code. It takes about a minute, and then you pick a time on our calendar.'],
  ['We inspect the roof', 'We get on the roof and photograph everything we find, damage or no damage.'],
  ['You get a straight answer', 'Photos and a written estimate. If you need a new roof, the Christmas offer applies. The decision is yours.'],
];

const FAQS = [
  ['Is the inspection really free?', 'Yes. The inspection and the written estimate are both free, and there is no obligation to buy anything.'],
  ['How do I get the $1,000 off and the free TV?', 'Both come with a qualifying roof replacement. Start with the free inspection; we go over the qualifying details with your written estimate.'],
  ['When does the Christmas offer end?', 'December 31, 2026.'],
  ['What if I only need a repair?', "Then we quote the repair. The $1,000 off and the TV are for roof replacements, but the inspection and written estimate are free either way."],
  ['Do the free gutters and the Puppy Promise apply to me?', 'They apply to complete retail (non-insurance) roof replacements. See the details at the bottom of this page.'],
  ['Do you offer financing?', 'Yes, we offer financing options. Our team reviews them with you along with your written estimate.'],
  ['Do you serve my area?', `We serve Nashville and these Middle Tennessee counties: ${SERVICE_COUNTIES.join(', ')}. Enter your ZIP code in the form and we'll check.`],
];

function Highlight({ children }) {
  return <span className="bg-amber-200/80 px-1 box-decoration-clone">{children}</span>;
}

function Cta({ children }) {
  return (
    <a href="#quote-form" className="block w-full sm:inline-block sm:w-auto text-center rounded-lg bg-red-600 hover:bg-red-700 text-white font-extrabold uppercase tracking-wide text-base sm:text-lg px-6 sm:px-8 py-4 shadow-lg transition">
      {children}
    </a>
  );
}

export default function ChristmasFunnel({ funnel }) {
  const { tvsLeft, tvsTotal } = funnel;
  const STACK = stack(tvsLeft, tvsTotal);
  const faqs = [
    ...FAQS.slice(0, 2),
    ['How many TVs are left?', `We are giving away ${tvsTotal} TVs in total with this offer, and ${tvsLeft} are left. Once they are gone, the free TV is gone, even if it is before December 31.`],
    ...FAQS.slice(2),
  ];
  return (
    <>
      {/* ── TIMER BAR: 10 minutes per visitor. A nudge only; the copy never
          says the offer expires when it hits zero (it runs to 12/31). ── */}
      <div className="sticky top-0 z-50 bg-primary px-4 py-2 sm:py-3 text-center shadow-lg">
        {/* Phones: label and timer share one row so the bar stays short. */}
        <div className="flex items-center justify-center gap-3 sm:block">
          <p className="text-white font-extrabold text-[11px] sm:text-sm uppercase tracking-wider sm:tracking-widest leading-snug text-left sm:text-center sm:mb-2">
            Claim your $1,000 off <br className="sm:hidden" />+ free TV in the next
          </p>
          <VisitorTimer minutes={10} doneText="Still here? You can still claim it. The offer ends December 31, 2026." />
        </div>
        <p className="text-white/75 text-[11px] sm:text-xs mt-1 sm:mt-1.5">
          Takes about a minute<span className="hidden sm:inline">. The offer itself ends at midnight on December 31, 2026.</span>
          <span className="sm:hidden"> · Offer itself ends Dec 31, 2026</span>
        </p>
      </div>
      <div className="hidden sm:block bg-red-600 px-4 py-2.5 text-center">
        <p className="text-white font-bold text-xs sm:text-sm">
          Only {tvsTotal} TVs are being given away, and {tvsLeft} are left. $1,000 off + a free 55&quot; Samsung 4K TV with a qualifying roof replacement.
        </p>
      </div>

      {/* ── HEADER ── */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-[68px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Image src="/images/logo-mascot-thumbsup.png" alt="" width={56} height={56} className="h-12 w-auto flex-shrink-0" priority />
            <div className="min-w-0 leading-tight">
              <p className="text-primary font-extrabold uppercase text-[13px] sm:text-lg leading-tight">{config.business.name}</p>
              <p className="hidden sm:block text-text-muted text-xs">Licensed, insured &amp; bonded · In business since 2020 · Goodlettsville, TN</p>
            </div>
          </div>
          <CallLink
            phoneRaw={nashville.phoneRaw} funnelSlug={funnel.slug} location="header"
            className="flex-shrink-0 inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-primary-light text-white font-extrabold text-sm sm:text-base px-4 min-h-[44px] transition"
          >
            <Phone size={16} fill="currentColor" /> <span className="hidden sm:inline">{nashville.phone}</span><span className="sm:hidden">Call</span>
          </CallLink>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="bg-white px-4 pt-4 sm:pt-7 pb-10 lg:pt-12 lg:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block rounded-full border-2 border-red-600 text-red-600 font-extrabold text-[11px] sm:text-xs uppercase tracking-widest px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
              Christmas offer · Nashville area
            </span>
            <h1 className="text-primary font-extrabold uppercase leading-[1.08] text-[1.7rem] sm:text-5xl lg:text-6xl sm:mb-4">
              Get <span className="text-red-600">$1,000 off</span> a new roof{' '}
              <Highlight>plus a free 55&quot; Samsung 4K TV</Highlight>
            </h1>
            <p className="mt-2 sm:mt-0 sm:mb-4 text-red-600 font-extrabold text-sm sm:text-lg uppercase tracking-wide">
              Only {tvsLeft} of {tvsTotal} TVs left
            </p>
            <p className="hidden sm:block text-text-dark text-xl leading-relaxed max-w-2xl mx-auto">
              It starts with a free roof inspection from a local, owner-run roofer. If you need a new roof,
              you get $1,000 off and the TV with a qualifying replacement. The offer ends December 31, 2026.
            </p>
          </div>

          <div className="mt-4 sm:mt-7 lg:mt-10 grid lg:grid-cols-[1fr_440px] gap-8 lg:gap-12 items-start">
            {/* The form comes first on phones. */}
            <div className="lg:order-2">
              <QualifyForm
                id="quote-form" funnelSlug={funnel.slug}
                heading="Claim Your $1,000 Off + Free TV"
                subheading="Step 1: check that we serve your ZIP code"
              />
            </div>

            <div className="lg:order-1">
              <p className="text-primary font-extrabold uppercase text-sm mb-2.5">Watch: meet Nate and the crew</p>
              <PromoVideo location="christmas_hero" funnelSlug={funnel.slug} />
              <p className="sm:hidden mt-5 text-text-dark leading-relaxed">
                It starts with a free roof inspection. If you need a new roof, you get $1,000 off and the TV with a qualifying replacement. The offer ends December 31, 2026.
              </p>
              <ul className="mt-6 space-y-3.5">
                {CHECKLIST.map(([lead, rest]) => (
                  <li key={lead} className="flex items-start gap-3 text-text-dark">
                    <CheckCircle2 size={22} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong className="text-primary">{lead}</strong> {rest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-9 border-y border-slate-200 py-4 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm font-bold text-primary">
            {['Licensed, insured & bonded', 'In business since 2020', 'Lifetime workmanship warranty', 'Owens Corning® & GAF shingles', 'We answer 24/7'].map(item => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Star size={14} className="text-cta" fill="currentColor" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5 SIGNS ── */}
      <section className="bg-bg-alt px-4 py-10 sm:py-12 lg:py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-primary font-extrabold uppercase text-2xl sm:text-4xl text-center leading-tight mb-3">
            The damage you <Highlight>can&apos;t see</Highlight> from the ground
          </h2>
          <p className="text-text-muted text-lg text-center max-w-2xl mx-auto mb-9">
            Most roof problems start small and out of sight. A free inspection is the easy way to know where yours stands.
          </p>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image src="/images/crew-working.jpg" alt="Stellar Roofing crew working on a roof" fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
            </div>
            <div>
              <h3 className="text-primary font-extrabold uppercase text-lg mb-4">5 signs your roof is trying to tell you something</h3>
              <ol className="space-y-3.5">
                {SIGNS.map(([lead, rest], i) => (
                  <li key={lead} className="flex items-start gap-3 text-text-dark">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-600 text-white font-extrabold text-sm flex items-center justify-center">{i + 1}</span>
                    <span><strong className="text-primary">{lead}</strong>: {rest}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6"><Cta>Get my free inspection</Cta></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OFFER STACK ── */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-primary font-extrabold uppercase text-2xl sm:text-4xl text-center leading-tight mb-3">
            Everything you get <span className="text-red-600">before Dec 31</span>
          </h2>
          <p className="text-text-muted text-lg text-center mb-8">
            The inspection, photos and written estimate are free. The bonuses come with a new roof.
          </p>
          <div className="rounded-2xl border-2 border-primary overflow-hidden shadow-md">
            <div className="bg-primary px-5 py-4 text-center">
              <p className="text-white font-extrabold uppercase text-xl">The Stellar Christmas Offer</p>
              <p className="text-white/80 text-sm mt-1">One visit. Everything photographed. Ends December 31, 2026.</p>
            </div>
            <ul>
              {STACK.map(item => (
                <li key={item.title} className={`flex items-start gap-3 px-5 py-4 border-t border-slate-200 ${item.bonus ? 'bg-amber-50' : 'bg-white'}`}>
                  <CheckCircle2 size={22} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    {item.tag && (
                      <span className="inline-block rounded bg-red-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-2 py-0.5 mb-1">{item.tag}</span>
                    )}
                    <p className="text-primary font-bold">{item.title}</p>
                    <p className="sm:hidden text-red-600 font-extrabold text-xs uppercase tracking-wide mb-0.5">{item.value}</p>
                    <p className="text-text-muted text-sm leading-relaxed">{item.body}</p>
                  </div>
                  <span className="hidden sm:block flex-shrink-0 text-primary font-extrabold text-sm text-right max-w-[6.5rem]">{item.value}</span>
                </li>
              ))}
            </ul>
            <div className="bg-white border-t border-slate-200 px-5 py-6 text-center">
              <Cta>Yes! Claim my Christmas offer</Cta>
              <p className="text-text-muted text-xs mt-3">No card. No deposit. No obligation to buy anything.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── REAL JOBS (Trusty gallery of Stellar's own projects) ── */}
      <section className="bg-white px-4 pb-12 lg:pb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-primary font-extrabold uppercase text-2xl sm:text-4xl text-center leading-tight mb-3">
            Real roofs. <Highlight>Our own jobs.</Highlight>
          </h2>
          <p className="text-text-muted text-lg text-center max-w-2xl mx-auto mb-8">
            Photos from recent Stellar projects around Middle Tennessee.
          </p>
          <ProjectGalleryEmbed src={nashville.projectGalleryEmbed} />
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-bg-alt px-4 py-10 sm:py-12 lg:py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-primary font-extrabold uppercase text-2xl sm:text-4xl text-center leading-tight mb-9">
            How it works: <Highlight>3 simple steps</Highlight>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {STEPS.map(([title, body], i) => (
              <div key={title} className="bg-white rounded-2xl border border-slate-200 p-6">
                <span className="inline-block rounded-full bg-red-600 text-white font-extrabold text-xs px-3 py-1 mb-3">Step {i + 1}</span>
                <h3 className="text-primary font-extrabold uppercase text-lg mb-2">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MEET NATE ── */}
      <section className="bg-white px-4 py-10 sm:py-12 lg:py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md">
            <Image src="/images/nate-with-dog.jpg" alt="Nate Sneed, owner of Stellar Roofing & Restorations, with a dog at Dog Oasis" fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-primary font-extrabold uppercase text-2xl sm:text-3xl leading-tight mb-3">Meet Nate, the owner</h2>
            <p className="text-text-dark leading-relaxed mb-4">
              Stellar Roofing &amp; Restorations is locally owned, based in Goodlettsville, and has been run by Nate Sneed since 2020.
              We install Owens Corning® and GAF shingles and back every roof replacement with a lifetime workmanship warranty.
            </p>
            <p className="rounded-xl bg-bg-alt px-5 py-4 text-primary font-bold">
              And yes, the dog in this photo is why the Puppy Promise exists.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-bg-alt px-4 py-10 sm:py-12 lg:py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-primary font-extrabold uppercase text-2xl sm:text-4xl text-center leading-tight mb-8">
            Questions? <span className="text-red-600">Answered straight.</span>
          </h2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group bg-white rounded-xl border border-slate-200">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-primary px-5 py-4">
                  {q}
                  <span className="text-red-600 text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-text-muted leading-relaxed px-5 pb-4 -mt-1">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING ── */}
      <section className="bg-primary px-4 py-10 sm:py-12 lg:py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-white font-extrabold uppercase text-2xl sm:text-4xl leading-tight mb-4">
            When the year ends, this offer ends
          </h2>
          <p className="text-white/85 text-lg leading-relaxed mb-7">
            The inspection is free and the photos are yours to keep. The $1,000 off and the free 55&quot; Samsung 4K TV end December 31, 2026, and only {tvsLeft} of the {tvsTotal} TVs are left.
          </p>
          <Cta>Yes! Claim my $1,000 off + free TV</Cta>
          <p className="text-white/80 mt-6">
            Rather talk? Call{' '}
            <CallLink phoneRaw={nashville.phoneRaw} funnelSlug={funnel.slug} location="closing" className="inline-block py-2 font-extrabold text-white underline">
              {nashville.phone}
            </CallLink>
            . We answer 24/7.
          </p>
        </div>
      </section>

      <FunnelFooter offerFinePrint={funnel.finePrint} />
    </>
  );
}
