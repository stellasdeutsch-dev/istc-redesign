import type { Metadata } from "next";
import Link from "next/link";
import { getCollection, mediaUrl } from "@/lib/cms";
import type { Project, ThematicArea } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import { ArrowIcon, Card, Container, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Thematic areas",
  description: "The four priorities that guide ISTC funding decisions, partnerships and research grants.",
};

export default async function ProgrammesPage() {
  const [areas, projects] = await Promise.all([
    getCollection<ThematicArea>("thematic-areas"),
    getCollection<Project>("projects"),
  ]);

  const countFor = (slug: string) =>
    projects.filter((project) => project.thematicAreas.includes(slug)).length;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Our work" }, { label: "Thematic areas" }]}
        eyebrow="Our work"
        title="Thematic areas"
        lead="Four priorities decide what ISTC funds. Each one says why it matters outside the laboratory and what the Center actually pays for."
      />

      <Container className="py-10 sm:py-14">
        <RevealGroup className="grid gap-6 lg:grid-cols-2">
          {areas.map((area) => (
            <li key={area.slug}>
              <Card interactive className="group flex h-full flex-col overflow-hidden">
                <div
                  className="flex items-center gap-4 px-6 py-5"
                  style={{ backgroundColor: area.surface }}
                >
                  <img src={mediaUrl(area.icon)} alt="" aria-hidden className="h-11 w-11 object-contain" />
                  <h2 className="font-display text-[22px] font-semibold" style={{ color: area.accent }}>
                    <Link href={`/work/programmes/${area.slug}`} className="after:absolute after:inset-0">
                      {area.title}
                    </Link>
                  </h2>
                  <span className="ml-auto rounded-full bg-white/70 px-2.5 py-1 text-[12px] font-medium text-[#10233a]">
                    {countFor(area.slug)} projects
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[15px] leading-relaxed">{area.summary}</p>

                  <div className="mt-5 rounded-lg border-l-[3px] border-accent bg-accent-soft px-4 py-3">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-accent-strong">
                      Why it matters to you
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed">{area.whyItMatters}</p>
                  </div>

                  <p className="mt-5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    What ISTC funds
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{area.focus}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {area.topics.map((topic) => (
                      <li key={topic}>
                        <Tag>{topic}</Tag>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                    Open {area.title} <ArrowIcon />
                  </span>
                </div>
              </Card>
            </li>
          ))}
        </RevealGroup>
      </Container>
    </>
  );
}
