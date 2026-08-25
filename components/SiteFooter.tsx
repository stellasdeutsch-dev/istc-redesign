import Link from "next/link";
import type { Navigation, SiteSettings } from "@/lib/types";
import { Container } from "./ui";

export default function SiteFooter({
  navigation,
  settings,
}: {
  navigation: Navigation;
  settings: SiteSettings;
}) {
  return (
    <footer className="mt-auto border-t border-border bg-bg-sunken">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2.4fr)]">
          <div>
            <p className="font-display text-lg font-semibold">{settings.fullName}</p>
            <p className="mt-2 max-w-[36ch] text-sm text-muted">{settings.tagline}</p>

            <address className="mt-5 space-y-1 text-sm not-italic text-muted">
              {settings.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>

            <dl className="mt-4 space-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="text-muted">General</dt>
                <dd>
                  <a className="text-brand-strong hover:underline" href={`mailto:${settings.email}`}>
                    {settings.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Press</dt>
                <dd>
                  <a className="text-brand-strong hover:underline" href={`mailto:${settings.pressEmail}`}>
                    {settings.pressEmail}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Procurement</dt>
                <dd>
                  <a
                    className="text-brand-strong hover:underline"
                    href={`mailto:${settings.procurementEmail}`}
                  >
                    {settings.procurementEmail}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Telephone</dt>
                <dd className="tabular">{settings.phone}</dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {navigation.footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                  {column.title}
                </p>
                <ul className="mt-3 grid gap-2 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-text transition hover:text-brand-strong">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col gap-2 py-5 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {settings.releaseNote} · Content managed in Strapi
          </p>
          <p>
            Redesign prototype of the ISTC website — not an official ISTC publication.
          </p>
        </Container>
      </div>
    </footer>
  );
}
