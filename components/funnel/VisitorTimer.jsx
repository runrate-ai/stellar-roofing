'use client';
import { useEffect, useState } from 'react';

// A 10-minute timer that starts fresh for each visitor (kept across reloads
// in the same visit via sessionStorage). It is a nudge to finish the form now.
// It must never say the offer or a "hold" expires when it reaches zero: the
// offer really runs to the deadline in lib/funnels.js, and the copy says so.
const KEY = 'claimTimerStart';

export default function VisitorTimer({ minutes = 10, doneText }) {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    let start = Date.now();
    try {
      const saved = Number(window.sessionStorage.getItem(KEY));
      if (saved > 0) start = saved;
      else window.sessionStorage.setItem(KEY, String(start));
    } catch {}
    const tick = () => setLeft(Math.max(0, minutes * 60 - Math.floor((Date.now() - start) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [minutes]);

  if (left === null) return <div className="h-[40px] w-[112px] sm:w-auto sm:h-[58px] flex-shrink-0" aria-hidden="true" />;
  if (left === 0) return <p className="text-white font-bold text-xs sm:text-base py-1 sm:py-2.5 text-left sm:text-center">{doneText}</p>;

  const parts = [['Minutes', Math.floor(left / 60)], ['Seconds', left % 60]];
  return (
    <div className="flex flex-shrink-0 items-center justify-center gap-1.5 sm:gap-2" role="timer" aria-label="Timer">
      {parts.map(([label, value], i) => (
        <div key={label} className="flex items-center gap-1.5 sm:gap-2">
          {i > 0 && <span className="text-white font-extrabold text-xl" aria-hidden="true">:</span>}
          <div className="w-[50px] sm:w-[62px] rounded-md bg-white py-1 sm:py-1.5 text-center shadow">
            <div className="text-primary font-extrabold text-lg sm:text-2xl leading-none tabular-nums">{String(value).padStart(2, '0')}</div>
            <div className="text-red-600 font-bold text-[8px] sm:text-[9px] uppercase tracking-wider sm:tracking-widest mt-0.5 sm:mt-1">{label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
