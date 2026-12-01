import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, mediaUrl } from "@/lib/cms";
import type { NewsArticle, Project, ThematicArea } from "@/lib/types";
import { formatDate } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import { ArrowIcon, ButtonLink, Card, Container, Section, SectionHeading, StatusTag, Tag } from "@/components/ui";

export async function generateStaticParams() {
  const areas = await getCollection<ThematicArea>("thematic-areas");
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const areas = await getCollection<ThematicArea>("thematic-areas");
  const area = areas.find((item) => item.slug === slug);
  return { title: area?.title ?? "Thematic area", description: area?.summary };
}

export default async function ThematicAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [areas, projects, articles] = await Promise.all([
    getCollection<ThematicArea>("thematic-areas"),
    getCollection<Project>("projects"),
    getCollection<NewsArticle>("news-articles"),
  ]);

  const area = areas.find((item) => item.slug === slug);
  if (!area) notFound();

  const areaProjects = projects.filter((project) => project.thematicAreas.includes(slug));
  const areaNews = articles.filter((article) => article.thematicAreas.includes(slug)).slice(0, 3);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our work" },
          { label: "Thematic areas", href: "/work/programmes" },
          { label: area.title },
        ]}
        eyebrow="Thematic area"
        title={area.title}
        lead={area.summary}
        meta={
          <ul className="flex flex-wrap gap-1.5">
            {area.topics.map((topic) => (
              <li key={topic}>
                <Tag>{topic}</Tag>
              </li>
            ))}
          </ul>
        }
        actions={
          <ButtonLink href="/work/programmes" variant="outline">
            All thematic areas
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <section>
              <h2 className="text-[21px] font-semibold">Why it matters</h2>
              <p className="prose-istc mt-3 text-[16px] leading-relaxed">{area.whyItMatters}</p>
            </section>
            <section className="mt-9">
              <h2 className="text-[21px] font-semibold">What ISTC funds</h2>
              <p className="prose-istc mt-3 text-[16px] leading-relaxed">{area.focus}</p>
            </section>
          </div>

          <aside>
            <Card className="p-6" >
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl"
                style={{ backgroundColor: area.surface }}
              >
                <img src={mediaUrl(area.icon)} alt="" aria-hidden className="h-10 w-10 object-contain" />
              </div>
              <dl className="grid gap-3 text-[13.5px]">
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Projects in this area
                  </dt>
                  <dd className="mt-0.5 tabular">{areaProjects.length}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Countries involved
                  </dt>
                  <dd className="mt-0.5">
                    {Array.from(new Set(areaProjects.flatMap((project) => project.countries))).join(", ") ||
                      "—"}
                  </dd>
                </div>
              </dl>
              <ButtonLink href="/opportunities/funding" className="mt-5 w-full" size="sm">
                Apply for funding
              </ButtonLink>
            </Card>
          </aside>
        </div>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="Projects"
            title={`${areaProjects.length} project${areaProjects.length === 1 ? "" : "s"} in ${area.title}`}
            action={
              <ButtonLink href="/work/projects" variant="outline">
                Search all projects
              </ButtonLink>
            }
          />
          <RevealGroup className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {areaProjects.map((project) => (
              <li key={project.slug}>
                <Card interactive className="group flex h-full flex-col p-5">
                  <div className="flex items-center gap-2">
                    <StatusTag status={project.status} />
                    <span className="text-[12px] text-muted tabular">{project.code}</span>
                  </div>
                  <h3 className="mt-3 text-[16px] font-semibold leading-snug">
                    <Link
                      href={`/work/projects/${project.slug}`}
                      className="after:absolute after:inset-0 hover:text-brand-strong"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
                    {project.summary}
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

      {areaNews.length > 0 ? (
        <Section>
          <Container>
            <SectionHeading eyebrow="Newsroom" title="Related news" />
            <RevealGroup className="grid gap-5 md:grid-cols-3">
              {areaNews.map((article) => (
                <li key={article.slug}>
                  <Card interactive className="group flex h-full flex-col p-5">
                    <span className="text-[12px] text-muted tabular">
                      {formatDate(article.publishedOn)}
                    </span>
                    <h3 className="mt-1.5 text-[16px] font-semibold leading-snug">
                      <Link
                        href={`/news/${article.slug}`}
                        className="after:absolute after:inset-0 hover:text-brand-strong"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
                      {article.standfirst}
                    </p>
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
