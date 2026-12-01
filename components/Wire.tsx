import type { ReactNode } from "react";

/**
 * Low-fidelity wireframe primitives. Deliberately unstyled beyond a dashed
 * outline and a label, so the page reads as structure rather than as design.
 */
export function WireBox({
  label,
  note,
  height = "md",
  tone = "default",
  className = "",
  children,
}: {
  label: string;
  note?: string;
  height?: "xs" | "sm" | "md" | "lg";
  tone?: "default" | "accent" | "solid";
  className?: string;
  children?: ReactNode;
}) {
  const heights = { xs: "min-h-[42px]", sm: "min-h-[68px]", md: "min-h-[104px]", lg: "min-h-[170px]" };
  const tones = {
    default: "border-border-strong bg-surface-muted/60",
    accent: "border-accent/60 bg-accent-soft",
    solid: "border-brand/50 bg-brand-soft",
  };

  return (
    <div
      className={`flex flex-col justify-center rounded-lg border border-dashed px-4 py-3 ${heights[height]} ${tones[tone]} ${className}`}
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">{label}</p>
      {note ? <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{note}</p> : null}
      {children}
    </div>
  );
}

export function WireFrame({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="rounded-xl border border-border bg-surface p-5">
      <figcaption className="mb-4">
        <h3 className="text-[16px] font-semibold">{title}</h3>
        <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{caption}</p>
      </figcaption>
      <div className="grid gap-2.5 rounded-lg bg-bg-sunken p-3">{children}</div>
    </figure>
  );
}
