'use client';
import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { pushDataLayer } from './tracking';

// Nate's short "pick your time" video on the booking page. Self-hosted and
// click-to-play: only the poster image loads until the visitor taps, so the
// calendar below is not slowed down. Lives under /images so the funnel
// subdomain's rewrite leaves the file path alone (see middleware matcher).
const SRC = '/images/video/nate-book-inspection.mp4';
const POSTER = '/images/video/nate-book-inspection-poster.jpg';

export default function BookVideo({ funnelSlug }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    pushDataLayer('promo_video_play', { click_location: 'book_page', funnel_slug: funnelSlug || null });
    // The <video> is already in the page, so this play() counts as the tap.
    ref.current?.play().catch(() => {});
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-black shadow-lg" style={{ aspectRatio: '16 / 9' }}>
      <video
        ref={ref}
        src={SRC}
        poster={POSTER}
        preload="none"
        playsInline
        controls={playing}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!playing && (
        <button
          type="button"
          onClick={start}
          aria-label="Play video: a message from Nate, owner of Stellar Roofing"
          className="group absolute inset-0 h-full w-full"
        >
          <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
          <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
            <span className="relative flex h-20 w-20 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-cta/70 motion-safe:animate-ping" />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-cta text-primary shadow-xl">
                <Play size={34} fill="currentColor" className="ml-1" />
              </span>
            </span>
            <span className="rounded-full bg-cta px-4 py-1.5 text-sm font-extrabold uppercase tracking-wide text-primary shadow-lg">
              Play me
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
