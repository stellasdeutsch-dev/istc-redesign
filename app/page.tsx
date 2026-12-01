import Link from "next/link";
import { getCollection, getSingle, mediaUrl } from "@/lib/cms";
import type {
  HomePage,
  MemberState,
  NewsArticle,
  Partner,
  Project,
  SiteSettings,
  ThematicArea,
} from "@/lib/types";
import { formatDate } from "@/lib/format";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import RevealGroup from "@/components/RevealGroup";
import ProjectVisual from "@/components/ProjectVisual";
import {
  ArrowIcon,
  ButtonLink,
  Card,
  Container,
  Section,
  SectionHeading,
  StatusTag,
  Tag,
} from "@/components/ui";

export default async function HomePageRoute() {
  const [home, settings, areas, projects, articles, members, partners] = await Promise.all([
    getSingle<HomePage>("home-page"),
    getSingle<SiteSettings>("site-setting"),
    getCollection<ThematicArea>("thematic-areas"),
    getCollection<Project>("projects"),
    getCollection<NewsArticle>("news-articles"),
    getCollection<MemberState>("member-states"),
    getCollection<Partner>("partners"),
  ]);

  const featured = projects.filter((project) => project.status === "open").slice(0, 3);
  const latest = [...articles].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn)).slice(0, 3);
  const areaTitle = (slug: string) => areas.find((area) => area.slug === slug)?.title ?? slug;

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="border-b border-border bg-bg-sunken">
        <Container className="py-14 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p
                data-enter=""
                className="text-xs font-semibold uppercase tracking-[0.09em] text-accent"
              >
                {home.heroEyebrow}
              </p>
              <h1
                data-enter=""
                style={{ "--enter-delay": "80ms" } as React.CSSProperties}
                className="mt-4 text-[38px] font-semibold leading-[1.08] sm:text-[52px]"
              >
                {home.heroTitle}
              </h1>
              <p
                data-enter=""
                style={{ "--enter-delay": "160ms" } as React.CSSProperties}
                className="mt-5 max-w-[56ch] text-[18px] leading-relaxed text-muted"
              >
                {home.heroLead}
              </p>
              <div
                data-enter=""
                style={{ "--enter-delay": "240ms" } as React.CSSProperties}
                className="mt-8 flex flex-wrap gap-3"
              >
                <ButtonLink href={home.heroPrimaryCta.href} size="lg">
                  {home.heroPrimaryCta.label}
                  <ArrowIcon />
                </ButtonLink>
                <ButtonLink href={home.heroSecondaryCta.href} variant="outline" size="lg">
                  {home.heroSecondaryCta.label}
                </ButtonLink>
              </div>
            </div>

            <figure
              data-enter=""
              style={{ "--enter-delay": "160ms" } as React.CSSProperties}
              className="relative"
            >
              <img
                src={mediaUrl(home.heroImage)}
                alt={home.heroImage.alternativeText ?? ""}
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-raised"
              />
              <figcaption className="mt-2 text-[12px] text-muted">
                Specimen image — to be replaced with ISTC photography.
              </figcaption>
            </figure>
          </div>

          <RevealGroup
            as="dl"
            className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
          >
            {home.stats.map((stat) => (
              <div key={stat.label} className="bg-surface p-5">
                <dt className="text-[13px] font-medium text-muted">{stat.label}</dt>
                <dd className="mt-1 font-display text-[30px] font-semibold tabular">
                  <CountUp value={stat.value} />
                </dd>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{stat.detail}</p>
              </div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ------------------------------------------------------ thematic areas */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we fund"
              title="Four thematic areas"
              lead={home.missionStatement}
              action={
                <ButtonLink href="/work/programmes" variant="outline">
                  All thematic areas
                </ButtonLink>
              }
            />
          </Reveal>

          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {areas.map((area) => (
              <li key={area.slug}>
                <Card interactive className="group flex h-full flex-col p-6">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: area.surface }}
                  >
                    <img src={mediaUrl(area.icon)} alt="" aria-hidden className="h-8 w-8 object-contain" />
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold">
                    <Link
                      href={`/work/programmes/${area.slug}`}
                      className="after:absolute after:inset-0 hover:text-brand-strong"
                    >
                      {area.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-4 text-[14px] leading-relaxed text-muted">
                    {area.summary}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                    Explore projects <ArrowIcon />
                  </span>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ------------------------------------------------------ audience paths */}
      <Section tone="sunken">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Get involved"
              title="Four ways to work with ISTC"
              lead="Each route states who it is for and what it asks of you, so you can tell in one line whether it applies."
            />
          </Reveal>

          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {home.audiencePaths.map((path) => (
              <li key={path.href}>
                <Card interactive className="group flex h-full flex-col p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-accent">
                    {path.audience}
                  </p>
                  <h3 className="mt-2 text-[17px] font-semibold">
                    <Link href={path.href} className="after:absolute after:inset-0 hover:text-brand-strong">
                      {path.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{path.description}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                    {path.cta} <ArrowIcon />
                  </span>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ----------------------------------------------------------- projects */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our work"
              title="Projects underway"
              lead="Every funded project has a public record: budget, partners, countries and what it aims to change."
              action={
                <ButtonLink href="/work/projects" variant="outline">
                  All projects
                </ButtonLink>
              }
            />
          </Reveal>

          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {featured.map((project) => (
              <li key={project.slug}>
                <Card interactive className="group flex h-full flex-col overflow-hidden">
                  <ProjectVisual
                    code={project.code}
                    area={areas.find((item) => item.slug === project.thematicAreas[0])}
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <StatusTag status={project.status} />
                    <h3 className="mt-3 text-[17px] font-semibold leading-snug">
                      <Link
                        href={`/work/projects/${project.slug}`}
                        className="after:absolute after:inset-0 hover:text-brand-strong"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">
                      {project.summary}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.thematicAreas.map((slug) => (
                        <li key={slug}>
                          <Tag tone="brand">{areaTitle(slug)}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* --------------------------------------------------------------- news */}
      <Section tone="sunken">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Newsroom"
              title="Latest news and events"
              action={
                <ButtonLink href="/news" variant="outline">
                  All news
                </ButtonLink>
              }
            />
          </Reveal>

          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {latest.map((article) => (
              <li key={article.slug}>
                <Card interactive className="group flex h-full flex-col overflow-hidden">
                  <img
                    src={mediaUrl(article.image)}
                    alt=""
                    aria-hidden
                    className="h-[132px] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag>{article.category}</Tag>
                      <span className="text-[12px] text-muted tabular">
                        {formatDate(article.publishedOn)}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[16px] font-semibold leading-snug">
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
                  </div>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ------------------------------------------------------- member states */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Governance"
              title="Ten member states"
              lead={home.memberStatesIntro}
              action={
                <ButtonLink href="/about/governance" variant="outline">
                  How ISTC is governed
                </ButtonLink>
              }
            />
          </Reveal>

          <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {members.map((member) => (
              <li
                key={member.country}
                className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3"
              >
                <img
                  src={mediaUrl(member.flag)}
                  alt=""
                  aria-hidden
                  className="h-8 w-8 shrink-0 rounded-full object-contain"
                />
                <span className="text-[14px] font-medium">{member.country}</span>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ----------------------------------------------------------- partners */}
      <Section tone="sunken">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Partners"
              title="Who we deliver with"
              lead="Government agencies, research universities and specialist centres."
              action={
                <ButtonLink href="/about/partners" variant="outline">
                  All partners
                </ButtonLink>
              }
            />
          </Reveal>

          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {partners.map((partner) => (
              <li key={partner.slug}>
                <Card className="flex h-full flex-col p-6">
                  <div className="flex h-[92px] items-center justify-center rounded-lg bg-white px-4">
                    <img
                      src={mediaUrl(partner.logo)}
                      alt={`${partner.name} logo`}
                      className="max-h-[58px] object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold">{partner.name}</h3>
                  <p className="mt-1 text-[12.5px] text-muted">
                    {partner.kind} · {partner.country}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{partner.description}</p>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* ----------------------------------------------------------------- cta */}
      <Section tone="brand">
        <Container className="text-center">
          <h2 className="mx-auto max-w-[22ch] text-[30px] font-semibold text-white sm:text-[38px]">
            Working on something that belongs here?
          </h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-[16px] leading-relaxed text-white/75">
            {settings.fullName} funds collaborative research, procures specialist equipment and
            convenes the partners needed to deliver it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/opportunities/funding" variant="accent" size="lg">
              Apply for funding
            </ButtonLink>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-lg border border-white/35 px-6 text-[15px] font-medium text-white transition hover:bg-white/10"
            >
              Talk to the Secretariat
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
