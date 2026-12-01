import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { WireBox, WireFrame } from "@/components/Wire";
import { Card, Container, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Wireframes & information architecture",
  description: "The structure behind the redesign: sitemap, page templates and layout rules.",
};

const iaBefore = [
  { label: "About ▾", items: ["Mission & Mandate", "Governance & Member States", "Documents & Reports", "Partners & Collaboration"] },
  { label: "Projects", items: ["Projects", "Thematic Areas (breadcrumb says “Programmes”)"] },
  { label: "Tenders", items: ["Tenders", "Consultants"] },
  { label: "Calls", items: ["Apply for Research", "Project Portal", "Documentation", "Expert & Consultant Database", "Careers"] },
  { label: "Media ▾", items: ["Newsroom", "Communication & Visibility"] },
];

const iaAfter = [
  { label: "About us", items: ["Mission & mandate", "Governance & member states", "Partners & collaboration", "Documents & reports"] },
  { label: "Our work", items: ["Thematic areas", "Projects"] },
  { label: "Get involved", items: ["Research funding", "Tenders & procurement", "Expert roster", "Careers"] },
  { label: "Newsroom", items: ["News & events", "Media kit"] },
];

export default function WireframesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Wireframes & IA" }]}
        eyebrow="About this prototype"
        title="Wireframes & information architecture"
        lead="The structural work behind the visual design: how the navigation was regrouped, and the three page templates every route is built from."
      />

      <Container className="py-10 sm:py-14">
        <section>
          <h2 className="text-[22px] font-semibold">1. Regrouping the navigation</h2>
          <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-muted">
            The original menu grouped pages by the department that owns them. “Calls” held a funding
            route, a document library, an expert database and a jobs board — four audiences in one
            label. The redesign groups by what a visitor is trying to do.
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <Card className="p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-muted">Before</p>
              <ul className="mt-4 grid gap-4">
                {iaBefore.map((group) => (
                  <li key={group.label}>
                    <p className="text-[14px] font-semibold">{group.label}</p>
                    <ul className="mt-1.5 grid gap-1 border-l border-border pl-4 text-[13.5px] text-muted">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-[13px] text-muted">
                Five top-level items, one of which (“Calls”) mixes four audiences. Two labels —
                “Projects” and “Programmes” — describe the same section.
              </p>
            </Card>

            <Card className="p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-accent">After</p>
              <ul className="mt-4 grid gap-4">
                {iaAfter.map((group) => (
                  <li key={group.label}>
                    <p className="text-[14px] font-semibold">{group.label}</p>
                    <ul className="mt-1.5 grid gap-1 border-l border-accent/40 pl-4 text-[13.5px] text-muted">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-[13px] text-muted">
                Four top-level items. “Get involved” gathers every route that asks something of the
                visitor, each labelled with its audience. Section naming is consistent throughout.
              </p>
            </Card>
          </div>
        </section>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="Templates"
            title="2. Three templates cover every page"
            lead="Detail, index and editorial. Keeping the count low is what makes the site cheap to extend from the CMS — a new content type reuses an existing template rather than inventing a layout."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <WireFrame
              title="Home"
              caption="Value proposition first, then the four thematic areas, then the audience routes. Everything below is a summary that links deeper."
            >
              <WireBox label="Header" note="Logo · 4 menu groups · search · theme · contact" height="xs" />
              <div className="grid gap-2.5 sm:grid-cols-[1.05fr_1fr]">
                <WireBox label="Hero copy" note="Eyebrow, H1, lead, two CTAs" height="md" tone="accent" />
                <WireBox label="Image" note="4:3, editorial" height="md" />
              </div>
              <WireBox label="Stat strip" note="4 figures with sources" height="xs" />
              <WireBox label="Thematic areas" note="4 linked cards" height="sm" tone="solid" />
              <WireBox label="Audience routes" note="4 cards: researcher, supplier, expert, journalist" height="sm" />
              <WireBox label="Projects · News" note="3 + 3 summary cards" height="sm" />
              <WireBox label="Member states · Partners" height="xs" />
              <WireBox label="Closing CTA" note="Inverted band" height="xs" tone="solid" />
              <WireBox label="Footer" note="5 columns + contact routes" height="xs" />
            </WireFrame>

            <WireFrame
              title="Index (list)"
              caption="Used by projects, tenders, news, careers and documents. The filter bar sits above the results, states how many matched, and shows active filters as removable chips."
            >
              <WireBox label="Header" height="xs" />
              <WireBox label="Page header" note="Breadcrumb · H1 · lead · actions" height="sm" tone="accent" />
              <WireBox label="Filter bar" note="Search + selects, all functional" height="sm" tone="solid" />
              <WireBox label="Active filters + result count" height="xs" />
              <div className="grid grid-cols-3 gap-2.5">
                <WireBox label="Card" height="md" />
                <WireBox label="Card" height="md" />
                <WireBox label="Card" height="md" />
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <WireBox label="Card" height="md" />
                <WireBox label="Card" height="md" />
                <WireBox label="Card" height="md" />
              </div>
              <WireBox label="Footer" height="xs" />
            </WireFrame>

            <WireFrame
              title="Detail"
              caption="Used by a project, tender, article, vacancy or committee member. Narrative on the left, a sticky facts panel on the right — so key figures stay visible while reading."
            >
              <WireBox label="Header" height="xs" />
              <WireBox label="Page header" note="Breadcrumb · eyebrow · H1 · lead · status" height="sm" tone="accent" />
              <div className="grid gap-2.5 sm:grid-cols-[1fr_0.42fr]">
                <div className="grid gap-2.5">
                  <WireBox label="Lead image" height="sm" />
                  <WireBox label="Body sections" note="Max 68ch, never justified" height="lg" />
                  <WireBox label="Structured blocks" note="Activities, documents, quotes" height="md" />
                </div>
                <WireBox label="Sticky facts panel" note="Passport / tender details / at a glance" height="lg" tone="solid" />
              </div>
              <WireBox label="Related items" note="3 cards from the same area" height="sm" />
              <WireBox label="Footer" height="xs" />
            </WireFrame>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Layout"
            title="3. Grid and rhythm"
            lead="One container width, one spacing scale, one measure for text."
          />

          <div className="grid gap-5 md:grid-cols-3">
            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Container</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                1180px maximum, 20–32px gutters. A narrow 860px variant is used for editorial pages.
                v1 used a 1440px frame with 120px gutters, which left desktop line lengths well past
                comfortable reading width.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Spacing</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                A 4px base scale. Sections are 56px apart on small screens and 80px on large. Card
                padding is 20px or 24px — no other values.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Measure</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Body copy is capped at 68 characters and left-aligned. v1 justified the project
                narrative, which opens rivers of white space at this column width.
              </p>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
