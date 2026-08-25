import type { Metadata } from "next";
import Link from "next/link";
import { getCollection } from "@/lib/cms";
import type { Job, Page, Tender } from "@/lib/types";
import { deadlineLabel } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import { ArrowIcon, Card, Container, Section, SectionHeading, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Get involved",
  description: "Funding, procurement, expertise and careers at ISTC — in one place.",
};

export default async function OpportunitiesPage() {
  const [pages, tenders, jobs] = await Promise.all([
    getCollection<Page>("pages"),
    getCollection<Tender>("tenders"),
    getCollection<Job>("jobs"),
  ]);

  const page = pages.find((item) => item.slug === "opportunities");
  const openTenders = tenders.filter((tender) => tender.status === "open");

  const routes = [
    {
      href: "/opportunities/funding",
      audience: "For research institutions",
      title: "Research funding",
      description: "Open calls for collaborative proposals across the four thematic areas.",
      requirement: "You need a consortium with a partner in another member state.",
      count: "Rolling calls",
    },
    {
      href: "/opportunities/tenders",
      audience: "For suppliers",
      title: "Tenders & procurement",
      description: "Goods, services and consultancy contracts under ISTC procurement rules.",
      requirement: "You need a registered company and relevant sector experience.",
      count: `${openTenders.length} open now`,
    },
    {
      href: "/opportunities/experts",
      audience: "For individual experts",
      title: "Expert roster",
      description: "Independent review and monitoring assignments matched to your expertise.",
      requirement: "You need five years of relevant experience and a declaration of interests.",
      count: "Always open",
    },
    {
      href: "/opportunities/careers",
      audience: "For job seekers",
      title: "Careers at ISTC",
      description: "Roles at the Secretariat in Astana and across the region.",
      requirement: "Eligibility varies by role — each vacancy states it.",
      count: `${jobs.length} vacancies`,
    },
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Get involved" }]}
        eyebrow={page?.eyebrow ?? "Opportunities"}
        title={page?.title ?? "Get involved"}
        lead={page?.lead}
      />

      <Container className="py-10 sm:py-14">
        <RevealGroup className="grid gap-5 md:grid-cols-2">
          {routes.map((route) => (
            <li key={route.href}>
              <Card interactive className="group flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-accent">
                    {route.audience}
                  </p>
                  <Tag tone="brand">{route.count}</Tag>
                </div>
                <h2 className="mt-2 text-[20px] font-semibold">
                  <Link href={route.href} className="after:absolute after:inset-0 hover:text-brand-strong">
                    {route.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{route.description}</p>
                <p className="mt-4 border-t border-border pt-4 text-[13.5px] text-muted">
                  <span className="font-medium text-text">Before you start: </span>
                  {route.requirement}
                </p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                  Open {route.title.toLowerCase()} <ArrowIcon />
                </span>
              </Card>
            </li>
          ))}
        </RevealGroup>
      </Container>

      {openTenders.length > 0 ? (
        <Section tone="sunken">
          <Container>
            <SectionHeading
              eyebrow="Closing soon"
              title="Open tenders"
              lead="Deadlines are shown in days remaining as well as dates."
            />
            <RevealGroup className="grid gap-3">
              {openTenders.slice(0, 4).map((tender) => (
                <li key={tender.slug}>
                  <Card interactive className="group flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-[15px] font-semibold">
                        <Link
                          href={`/opportunities/tenders/${tender.slug}`}
                          className="after:absolute after:inset-0 hover:text-brand-strong"
                        >
                          {tender.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-[12.5px] text-muted tabular">
                        {tender.reference} · {tender.category} · {tender.location}
                      </p>
                    </div>
                    <span className="shrink-0 text-[13px] font-medium text-accent-strong">
                      {deadlineLabel(tender.deadline)}
                    </span>
                  </Card>
                </li>
              ))}
            </RevealGroup>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
