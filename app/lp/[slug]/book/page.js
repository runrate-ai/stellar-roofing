import { notFound } from 'next/navigation';
import { ChevronsDown } from 'lucide-react';
import FunnelHeader from '../../../../components/funnel/FunnelHeader';
import FunnelFooter from '../../../../components/funnel/FunnelFooter';
import BookingEmbed from '../../../../components/funnel/BookingEmbed';
import BookVideo from '../../../../components/funnel/BookVideo';
import config from '../../../../lib/config';
import { getFunnel } from '../../../../lib/funnels';

// Booking page for people who already sent their details through a Facebook
// instant form. Live at get.thestellarroofing.com/christmas/book.
//
// Two versions, picked by the link the form's button opens:
// - Christmas forms (Form 11, Form 12) link here with utm_campaign=xmas_form11
//   / xmas_form12: Nate's Christmas TV video + the Christmas fine print.
// - Any other form (the Dec 14 "$6,299 Nashville Logic" form links here with
//   no UTM): no video, no Christmas offer, only the calendar. Those people saw
//   a different offer, so the page must not show them the TV deal.
//
// Only the video (Christmas version) and the calendar. On purpose there is NO ConversionEvent
// here: these people are already leads in Meta and GHL, so firing a website
// "Lead" would count each of them twice. The booking itself reaches Meta
// through the GHL "CAPI - Appointment Booked" workflow.

const nashville = config.locations.nashville;

// Fine print for the Christmas version: the Christmas offer, without the gutters
// and dog-day lines (those are not part of what this page or the form promises).
const XMAS_FINE_PRINT =
  '$1,000 off and a free 55" 4K TV with a qualifying roof replacement. Qualifying details are confirmed with your written estimate. The free TV is limited to 10 TVs in total, while they last. Offer ends 12/31/2026. Samsung is a trademark of Samsung Electronics; Stellar Roofing & Restorations is not affiliated with Samsung. ' +
  'Stellar Roofing & Restorations is an independent contractor and is not an affiliate of Owens Corning Roofing and Asphalt, LLC or its affiliated companies, or of GAF. Offers subject to change or withdrawal at any time.';

// Fine print for every other visitor: no offer named, only the shingle notice.
const PLAIN_FINE_PRINT =
  'Stellar Roofing & Restorations is an independent contractor and is not an affiliate of Owens Corning Roofing and Asphalt, LLC or its affiliated companies, or of GAF.';

function isChristmasVisit(searchParams) {
  const campaign = searchParams?.utm_campaign;
  const value = Array.isArray(campaign) ? campaign[0] : campaign;
  return typeof value === 'string' && value.toLowerCase().startsWith('xmas');
}

export function generateStaticParams() {
  return [{ slug: 'christmas' }];
}

export const dynamicParams = false;

export const metadata = {
  title: { absolute: 'Pick Your Inspection Time | Stellar Roofing & Restorations' },
  description: 'We got your info. Pick a day and time for your free roof inspection.',
  robots: { index: false, follow: false },
};

export default function FunnelBookPage({ params, searchParams }) {
  const funnel = getFunnel(params.slug);
  if (!funnel) notFound();
  const christmas = isChristmasVisit(searchParams);

  return (
    <>
      <FunnelHeader />

      <section className="bg-primary px-4 pt-5 pb-6 lg:pt-10 lg:pb-10">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl lg:text-4xl font-extrabold text-white leading-tight">
            We Got Your Info. Now Pick Your Inspection Time.
          </h1>
          {christmas && (
            <>
            {/* Bouncing arrows that point down at the video. */}
            <div className="flex items-center justify-center gap-3 mt-3 mb-2 text-cta" aria-hidden="true">
              <ChevronsDown size={30} strokeWidth={3} className="motion-safe:animate-bounce" />
              <span className="text-sm lg:text-base font-extrabold uppercase tracking-wide">Watch this first</span>
              <ChevronsDown size={30} strokeWidth={3} className="motion-safe:animate-bounce" />
            </div>
            <BookVideo funnelSlug={funnel.slug} />
            </>
          )}
        </div>
      </section>

      <section id="book" className="bg-bg-alt px-4 pt-5 pb-10 lg:pt-10 lg:pb-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl lg:text-3xl font-extrabold text-primary text-center">
            Book Your Free Roof Inspection
          </h2>
          <p className="text-text-muted text-sm lg:text-base text-center mt-1 mb-4">
            Use the same name and phone number you gave us on Facebook.
          </p>
          {/* Bouncing arrows that point down at the calendar. */}
          <div className="flex items-center justify-center gap-3 mb-2 text-cta-hover" aria-hidden="true">
            <ChevronsDown size={34} strokeWidth={3} className="motion-safe:animate-bounce" />
            <span className="text-sm lg:text-base font-extrabold uppercase tracking-wide">Then pick a time</span>
            <ChevronsDown size={34} strokeWidth={3} className="motion-safe:animate-bounce" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm bg-white ring-2 ring-cta">
            <BookingEmbed src={nashville.bookingWidget} />
          </div>
          <p className="text-text-muted text-sm text-center mt-5">
            Rather talk?{' '}
            <a href={`tel:${nashville.phoneRaw}`} className="font-bold text-primary underline">
              Call {nashville.phone}
            </a>
            . We answer 24/7.
          </p>
        </div>
      </section>

      <FunnelFooter offerFinePrint={christmas ? XMAS_FINE_PRINT : PLAIN_FINE_PRINT} />
    </>
  );
}
