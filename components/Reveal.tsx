"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { registerReveal } from "@/lib/reveal";

/**
 * Reveals its children once they scroll into view.
 *
 * The hidden starting state lives in CSS behind `prefers-reduced-motion:
 * no-preference` and `html.js`, so this component is purely additive: without
 * JavaScript, or with reduced motion requested, the children are simply there.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  /** Stagger within a group, in milliseconds. */
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    return registerReveal([node]);
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
