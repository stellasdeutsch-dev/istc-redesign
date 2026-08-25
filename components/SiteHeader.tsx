"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Navigation } from "@/lib/types";
import ThemeToggle from "./ThemeToggle";
import { ChevronIcon, Container } from "./ui";

function isCurrent(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const target = href.replace(/\/$/, "") || "/";
  if (target === "/") return path === "/";
  return path === target || path.startsWith(`${target}/`);
}

function groupIsCurrent(pathname: string, group: Navigation["primary"][number]) {
  return [group.href, ...group.links.map((link) => link.href)].some((href) =>
    isCurrent(pathname, href),
  );
}

export default function SiteHeader({ navigation }: { navigation: Navigation }) {
  const pathname = usePathname();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    function onClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenGroup(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-bg/92 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ease-out ${
        scrolled ? "border-border shadow-card" : "border-transparent"
      }`}
    >
      <Container>
        <div ref={navRef} className="flex h-16 items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-[17px] font-semibold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand text-[13px] font-bold text-brand-contrast">
              I
            </span>
            ISTC
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.primary.map((group) => {
                const expanded = openGroup === group.label;
                const current = groupIsCurrent(pathname, group);
                return (
                  <li key={group.label} className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenGroup(expanded ? null : group.label)}
                      aria-expanded={expanded}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition ${
                        current ? "text-brand-strong" : "text-text hover:text-brand-strong"
                      }`}
                    >
                      <span className={current ? "font-semibold" : ""}>{group.label}</span>
                      <ChevronIcon
                        className={`transition-transform duration-200 ease-out motion-reduce:transform-none ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {expanded ? (
                      <div
                        data-menu=""
                        className="absolute left-0 top-full z-50 w-[340px] rounded-xl border border-border bg-surface p-2 shadow-raised"
                      >
                        {group.summary ? (
                          <p className="px-3 py-2 text-[12.5px] leading-relaxed text-muted">
                            {group.summary}
                          </p>
                        ) : null}
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                                className="block rounded-lg px-3 py-2.5 transition duration-200 ease-out hover:translate-x-0.5 hover:bg-surface-muted motion-reduce:hover:translate-x-0"
                              >
                                <span className="block text-sm font-medium">{link.label}</span>
                                {link.description ? (
                                  <span className="mt-0.5 block text-[12.5px] text-muted">
                                    {link.description}
                                  </span>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/search"
              className="hidden h-9 items-center gap-2 rounded-lg border border-border px-3 text-[13px] text-muted transition hover:border-border-strong hover:text-text sm:flex"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.4" />
                <path d="M10.4 10.4 14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              Search
            </Link>
            <ThemeToggle />
            {navigation.utility.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hidden h-9 items-center rounded-lg bg-brand px-4 text-[13px] font-medium text-brand-contrast transition hover:bg-brand-strong sm:flex"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden>
                <path
                  d={mobileOpen ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen ? (
        <div id="mobile-nav" data-menu="" className="border-t border-border bg-surface lg:hidden">
          <Container className="py-4">
            <nav aria-label="Primary mobile">
              <ul className="grid gap-5">
                {navigation.primary.map((group) => (
                  <li key={group.label}>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      {group.label}
                    </p>
                    <ul className="mt-2 grid gap-1">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="block rounded-lg px-2 py-2 text-sm transition hover:bg-surface-muted"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
                <li className="flex gap-2">
                  <Link
                    href="/search"
                    className="flex h-10 flex-1 items-center justify-center rounded-lg border border-border text-sm"
                  >
                    Search
                  </Link>
                  <Link
                    href="/contact"
                    className="flex h-10 flex-1 items-center justify-center rounded-lg bg-brand text-sm font-medium text-brand-contrast"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
