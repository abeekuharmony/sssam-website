"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * COUNT-UP number that animates when scrolled into view.
 * ------------------------------------------------------
 * Robust by design:
 *  - It renders the FINAL value on the server, so if JavaScript never loads
 *    the real figure is still shown (no "0" or blank).
 *  - Only when JS runs and the user hasn't asked for reduced motion does it
 *    reset to 0 and count up (once) as it enters the viewport.
 *  - Uses requestAnimationFrame (smooth) + IntersectionObserver (trigger).
 */
export default function CountUp({
  end,
  duration = 1400,
  suffix = "",
  pad2 = false,
}: {
  end: number;
  duration?: number;
  suffix?: string;
  pad2?: boolean; // show a leading zero for single digits (e.g. 9 -> 09)
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Start at the final value → correct for SSR and no-JS visitors.
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (reduce) {
      setValue(end);
      return;
    }
    const el = ref.current;
    if (!el) return;

    // Reset to 0 (happens off-screen before the user scrolls here).
    setValue(0);
    let raf = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
          setValue(Math.round(eased * end));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [end, duration, reduce]);

  const shown = pad2 && value < 10 ? `0${value}` : String(value);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}
