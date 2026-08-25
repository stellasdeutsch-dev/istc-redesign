import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ------------------------------------------------------------------ layout */

export function Container({
  children,
  className = "",
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: "default" | "narrow" | "wide";
}) {
  const max =
    width === "narrow" ? "max-w-[860px]" : width === "wide" ? "max-w-[1320px]" : "max-w-[1180px]";
  return <div className={`mx-auto w-full ${max} px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "sunken" | "brand";
  id?: string;
}) {
  const background =
    tone === "sunken" ? "bg-bg-sunken" : tone === "brand" ? "bg-brand-deep text-white" : "";
  return (
    <section id={id} className={`py-14 sm:py-20 ${background} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-[60ch]">
        {eyebrow ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.09em] text-accent">{eyebrow}</p>
        ) : null}
        <h2 className="text-2xl font-semibold sm:text-[28px]">{title}</h2>
        {lead ? <p className="mt-2 text-[15px] leading-relaxed text-muted">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/* ----------------------------------------------------------------- buttons */

const buttonBase =
  "group/btn inline-flex items-center justify-center gap-2 rounded-lg font-medium transition duration-200 ease-out active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const buttonVariants = {
  primary: "bg-brand text-brand-contrast hover:bg-brand-strong",
  accent: "bg-accent text-white hover:bg-accent-strong",
  outline: "border border-border-strong bg-surface text-text hover:border-brand hover:text-brand",
  ghost: "text-brand hover:bg-brand-soft",
  quiet: "text-muted hover:text-text",
} as const;

const buttonSizes = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[15px]",
} as const;

export function buttonClass(
  variant: keyof typeof buttonVariants = "primary",
  size: keyof typeof buttonSizes = "md",
) {
  return `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={`${buttonClass(variant, size)} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------- tags */

const tagTones = {
  neutral: "bg-neutral-soft text-muted",
  brand: "bg-brand-soft text-brand-strong",
  accent: "bg-accent-soft text-accent-strong",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
} as const;

export function Tag({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: keyof typeof tagTones;
}) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-md px-2 py-[3px] text-[12px] font-medium leading-5 ${tagTones[tone]}`}
    >
      {children}
    </span>
  );
}

/**
 * Status is announced with a word and a shape, never colour alone —
 * the dot is filled for open and hollow for closed.
 */
export function StatusTag({ status }: { status: "open" | "closed" }) {
  const open = status === "open";
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-md px-2 py-[3px] text-[12px] font-medium leading-5 ${
        open ? "bg-success-soft text-success" : "bg-neutral-soft text-muted"
      }`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${open ? "bg-success" : "border border-current"}`}
      />
      {open ? "Open" : "Closed"}
    </span>
  );
}

/* ------------------------------------------------------------------- cards */

export function Card({
  children,
  className = "",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`relative rounded-xl border border-border bg-surface ${
        interactive
          ? "transition duration-300 ease-out hover:-translate-y-0.5 hover:border-border-strong hover:shadow-raised motion-reduce:hover:translate-y-0"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      <p className="mx-auto mt-2 max-w-[46ch] text-sm text-muted">{hint}</p>
    </div>
  );
}

/* ------------------------------------------------------------------- icons */

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      aria-hidden
      className={`transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transform-none ${className}`}
    >
      <path
        d="M2.5 8h11M9.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" width="11" height="11" fill="none" aria-hidden className={className}>
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FileIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden className={className}>
      <path d="M5 2.5h6.5L15.5 6.5v11h-10.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M11.5 2.5V6.5h4" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden className={className}>
      <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.4 10.4 14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
