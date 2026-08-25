import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/cms";
import type { Project, ThematicArea } from "@/lib/types";
import { formatDate, formatDateRange } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import ProjectVisual from "@/components/ProjectVisual";
import { ArrowIcon, ButtonLink, Card, Container, Section, SectionHeading, StatusTag, Tag } from "@/components/ui";

export async function generateStaticParams() {
  const projects = await getCollection<Project>("projects");
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getCollection<Project>("projects");
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title ?? "Project", description: project?.summary };
}

const activityTones: Record<string, string> = {
  violet: "bg-[#EFE7F7] text-[#5B3382] dark:bg-[#2A1F3A] dark:text-[#C7A9E6]",
  navy: "bg-brand-soft text-brand-strong",
  amber: "bg-warning-soft text-warning",
};

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [projects, areas] = await Promise.all([
    getCollection<Project>("projects"),
    getCollection<ThematicArea>("thematic-areas"),
  ]);

  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const areaTitle = (areaSlug: string) =>
    areas.find((area) => area.slug === areaSlug)?.title ?? areaSlug;

  const related = projects
    .filter(
      (item) =>
        item.slug !== project.slug &&
        item.thematicAreas.some((area) => project.thematicAreas.includes(area)),
    )
    .slice(0, 3);

  const passport: { term: string; value: string }[] = [
    { term: "Project number", value: project.code },
    { term: "Budget", value: project.budget },
    { term: "Duration", value: formatDateRange(project.startDate, project.endDate) },
    { term: "Lead country", value: project.leadCountry },
    { term: "All countries", value: project.countries.join(", ") },
    { term: "Contributing partners", value: project.contributingPartners.join(", ") || "—" },
    { term: "Associate partners", value: project.associatePartners.join(", ") || "—" },
    { term: "Implementing partner", value: project.implementingPartner },
    { term: "Last updated", value: formatDate(project.updatedOn) },
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our work", href: "/work/programmes" },
          { label: "Projects", href: "/work/projects" },
          { label: project.title },
        ]}
        eyebrow={`Project ${project.code}`}
        title={project.title}
        lead={project.summary}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <StatusTag status={project.status} />
            {project.thematicAreas.map((areaSlug) => (
              <Link key={areaSlug} href={`/work/programmes/${areaSlug}`}>
                <Tag tone="brand">{areaTitle(areaSlug)}</Tag>
              </Link>
            ))}
          </div>
        }
        actions={
          <ButtonLink href="/work/projects" variant="outline">
            All projects
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div className="overflow-hidden rounded-xl border border-border">
              <ProjectVisual
                code={project.code}
                area={areas.find((item) => item.slug === project.thematicAreas[0])}
                size="banner"
              />
            </div>

            {project.executiveSummary ? (
              <section className="mt-10">
                <h2 className="text-[21px] font-semibold">Summary</h2>
                <p className="prose-istc mt-3 text-[16px] leading-relaxed">{project.executiveSummary}</p>
              </section>
            ) : null}

            {project.objectives ? (
              <section className="mt-9">
                <h2 className="text-[21px] font-semibold">Context and objectives</h2>
                <p className="prose-istc mt-3 text-[16px] leading-relaxed">{project.objectives}</p>
              </section>
            ) : null}

            {project.expectedResults ? (
              <section className="mt-9">
                <h2 className="text-[21px] font-semibold">Expected results</h2>
                <p className="prose-istc mt-3 text-[16px] leading-relaxed">{project.expectedResults}</p>
              </section>
            ) : null}

            {!project.executiveSummary ? (
              <p className="mt-10 rounded-xl border border-dashed border-border-strong bg-surface px-6 py-10 text-center text-sm text-muted">
                Narrative sections for this project are still to be supplied in the CMS.
              </p>
            ) : null}

            {project.activities.length > 0 ? (
              <section className="mt-12">
                <h2 className="text-[21px] font-semibold">Activities</h2>
                <p className="mt-2 max-w-[68ch] text-[15px] text-muted">
                  Each activity records the gap it addresses and what it will contribute — so progress
                  can be judged against intent.
                </p>
                <ul className="mt-5 grid gap-4">
                  {project.activities.map((activity) => (
                    <li key={activity.type}>
                      <Card className="p-5 sm:p-6">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-1 text-[12.5px] font-medium ${
                            activityTones[activity.tone] ?? activityTones.navy
                          }`}
                        >
                          {activity.type}
                        </span>
                        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                          <div>
                            <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                              Gap addressed
                            </dt>
                            <dd className="mt-1.5 text-[14px] leading-relaxed">{activity.rationale}</dd>
                          </div>
                          <div>
                            <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                              Intended contribution
                            </dt>
                            <dd className="mt-1.5 text-[14px] leading-relaxed">{activity.contribution}</dd>
                          </div>
                        </dl>
                      </Card>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.testimonials.length > 0 ? (
              <section className="mt-12">
                <h2 className="text-[21px] font-semibold">What partners say</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.testimonials.map((testimonial) => (
                    <li key={testimonial.name}>
                      <Card className="flex h-full flex-col p-6">
                        <blockquote className="text-[15px] leading-relaxed">
                          “{testimonial.quote}”
                        </blockquote>
                        <footer className="mt-4 border-t border-border pt-4 text-[13px]">
                          <p className="font-medium">{testimonial.name}</p>
                          <p className="text-muted">
                            {testimonial.role} · {testimonial.organisation}
                          </p>
                        </footer>
                      </Card>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Project passport</h2>
              <dl className="mt-4 grid gap-3.5 text-[13.5px]">
                {passport.map((row) => (
                  <div key={row.term} className="grid gap-0.5">
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                      {row.term}
                    </dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </aside>
        </div>
      </Container>

      {related.length > 0 ? (
        <Section tone="sunken">
          <Container>
            <SectionHeading
              eyebrow="Related"
              title="Other projects in these areas"
              action={
                <ButtonLink href="/work/projects" variant="outline">
                  All projects
                </ButtonLink>
              }
            />
            <RevealGroup className="grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Card interactive className="group flex h-full flex-col p-5">
                    <div className="flex items-center gap-2">
                      <StatusTag status={item.status} />
                      <span className="text-[12px] text-muted tabular">{item.code}</span>
                    </div>
                    <h3 className="mt-3 text-[16px] font-semibold leading-snug">
                      <Link
                        href={`/work/projects/${item.slug}`}
                        className="after:absolute after:inset-0 hover:text-brand-strong"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
                      {item.summary}
                    </p>
                    <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                      Project details <ArrowIcon />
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
