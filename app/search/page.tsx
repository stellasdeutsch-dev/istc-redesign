import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import type { Job, NewsArticle, Page, Project, Tender, ThematicArea } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import SiteSearch, { type SearchDoc } from "@/components/SiteSearch";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Search", description: "Search the ISTC website." };

export default async function SearchPage() {
  const [projects, tenders, articles, jobs, areas, pages] = await Promise.all([
    getCollection<Project>("projects"),
    getCollection<Tender>("tenders"),
    getCollection<NewsArticle>("news-articles"),
    getCollection<Job>("jobs"),
    getCollection<ThematicArea>("thematic-areas"),
    getCollection<Page>("pages"),
  ]);

  const docs: SearchDoc[] = [
    ...projects.map((project) => ({
      type: "Project",
      title: project.title,
      summary: project.summary,
      href: `/work/projects/${project.slug}`,
      keywords: `${project.code} ${project.countries.join(" ")} ${project.thematicAreas.join(" ")}`,
    })),
    ...tenders.map((tender) => ({
      type: "Tender",
      title: tender.title,
      summary: `${tender.category} · ${tender.location} · closes ${tender.deadline}`,
      href: `/opportunities/tenders/${tender.slug}`,
      keywords: `${tender.reference} ${tender.country} procurement`,
    })),
    ...articles.map((article) => ({
      type: "News",
      title: article.title,
      summary: article.standfirst,
      href: `/news/${article.slug}`,
      keywords: `${article.category} ${article.countries.join(" ")}`,
    })),
    ...jobs.map((job) => ({
      type: "Vacancy",
      title: job.title,
      summary: `${job.location} · ${job.contractType}`,
      href: `/opportunities/careers/${job.slug}`,
      keywords: `careers job vacancy ${job.eligibility}`,
    })),
    ...areas.map((area) => ({
      type: "Thematic area",
      title: area.title,
      summary: area.summary,
      href: `/work/programmes/${area.slug}`,
      keywords: area.topics.join(" "),
    })),
    ...pages.map((page) => ({
      type: "Page",
      title: page.title,
      summary: page.lead,
      href:
        page.slug === "about"
          ? "/about"
          : page.slug === "contact"
            ? "/contact"
            : page.slug === "media-kit"
              ? "/media-kit"
              : `/${page.slug.replace(/^about-/, "about/").replace(/^opportunities-/, "opportunities/")}`,
      keywords: page.eyebrow,
    })),
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
        eyebrow="Search"
        title="Search the site"
        lead="One box across projects, tenders, news, vacancies, thematic areas and pages."
      />
      <Container className="py-10 sm:py-14">
        <SiteSearch docs={docs} />
      </Container>
    </>
  );
}
