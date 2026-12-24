"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts a stat up from 0 when it scrolls into view ("2,500+", "7 days").
 * A year like "2014" never counts: a halfway value reads as a wrong start year.
 * The real value stays on the page until the count begins, so search engines,
 * no-JS readers and anyone who hasn't scrolled there never see a placeholder.
 */
export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : NaN;
  const isYear = target >= 1900 && target <= 2100 && !match?.[2].includes(",");
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target) || isYear) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(2, -10 * p);
        setShown(Math.round(target * (p === 1 ? 1 : eased)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, isYear, duration]);

  if (!match || shown === null) return <span ref={ref}>{value}</span>;
  const num = shown.toLocaleString("en-US");
  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      {match[1]}{num}{match[3]}
    </span>
  );
}
