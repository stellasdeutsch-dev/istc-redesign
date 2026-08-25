"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { registerReveal } from "@/lib/reveal";

/**
 * Reveals the direct children of a list in sequence as it scrolls into view.
 *
 * Staggering is applied to the elements themselves rather than to wrappers, so
 * a `<ul>` keeps its list semantics — no extra `<div>` between the list and its
 * items.
 */
export default function RevealGroup({
  children,
  className = "",
  as: Tag = "ul",
  step = 70,
  max = 350,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Delay between consecutive items, in milliseconds. */
  step?: number;
  /** Ceiling for the stagger, so long lists still settle quickly. */
  max?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const items = Array.from(container.children) as HTMLElement[];
    items.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index * step, max)}ms`);
    });

    return registerReveal(items);
  }, [max, step]);

  return (
    <Tag ref={ref} data-reveal-group="" className={className}>
      {children}
    </Tag>
  );
}
