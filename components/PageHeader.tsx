import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Container } from "./ui";

export type Crumb = { label: string; href?: string };

/**
 * One page header for every interior page.
 *
 * v1 opened each page with a full-width dark photo banner. It repeated the same
 * stock image, pushed content below the fold and carried no information. Here
 * the header is text-first: breadcrumbs, eyebrow, H1, a lead that says what the
 * page is for, and an optional action row. Photography now appears only where
 * it is editorial (home, news articles).
 */
export default function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  meta,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  actions?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border bg-bg-sunken">
      <Container className="pb-10 pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-muted">
            {crumbs.map((crumb, index) => (
              <Fragment key={`${crumb.label}-${index}`}>
                {index > 0 ? (
                  <li aria-hidden className="text-border-strong">
                    /
                  </li>
                ) : null}
                <li>
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition hover:text-brand-strong">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-text">
                      {crumb.label}
                    </span>
                  )}
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[62ch]">
            {eyebrow ? (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.09em] text-accent">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-[30px] font-semibold sm:text-[38px]">{title}</h1>
            {lead ? <p className="mt-3 text-[17px] leading-relaxed text-muted">{lead}</p> : null}
            {meta ? <div className="mt-4">{meta}</div> : null}
          </div>
          {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
        </div>

        {children}
      </Container>
    </div>
  );
}
