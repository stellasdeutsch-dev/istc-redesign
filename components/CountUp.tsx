"use client";

import { useEffect, useRef, useState } from "react";
import { registerReveal } from "@/lib/reveal";

/**
 * Animates a statistic up to its value the first time it is seen.
 *
 * The resting state is always the real figure. Counting starts from zero only
 * once the trigger has actually fired, so a statistic can never be left showing
 * "0" because an observer never ran — a wrong number is worse than a missing
 * animation.
 *
 * Values arrive from the CMS as display text ("1,200", "€3.5M", "10"), so the
 * numeric part is extracted and the surrounding characters preserved. A string
 * with no number in it renders unchanged.
 */
function parse(value: string) {
  const match = value.match(/^(\D*)([\d.,]+)(.*)$/);
  if (!match) return null;

  const [, prefix, digits, suffix] = match;
  const grouped = digits.includes(",") && !/,\d{1,2}$/.test(digits);
  const numeric = Number(digits.replace(/,/g, ""));
  if (Number.isNaN(numeric)) return null;

  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return { prefix, suffix, numeric, decimals, grouped };
}

export default function CountUp({ value, duration = 900 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    const parsed = parse(value);
    if (!node || !parsed) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const format = (current: number) => {
      const rounded = current.toFixed(parsed.decimals);
      const body = parsed.grouped
        ? Number(rounded).toLocaleString("en-GB", {
            minimumFractionDigits: parsed.decimals,
            maximumFractionDigits: parsed.decimals,
          })
        : rounded;
      return `${parsed.prefix}${body}${parsed.suffix}`;
    };

    let frame = 0;

    const cleanup = registerReveal([node], () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        // Decelerating curve — quick at first, settling into the final figure.
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(progress === 1 ? value : format(parsed.numeric * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    });

    return () => {
      cleanup();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [duration, value]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>{display}</span>
    </span>
  );
}
