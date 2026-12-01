import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, mediaUrl } from "@/lib/cms";
import type { NewsArticle, ThematicArea } from "@/lib/types";
import { formatDate } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import Prose from "@/components/Prose";
import { ButtonLink, Card, Container, Section, SectionHeading, Tag } from "@/components/ui";

export async function generateStaticParams() {
  const articles = await getCollection<NewsArticle>("news-articles");
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getCollection<NewsArticle>("news-articles");
  const article = articles.find((item) => item.slug === slug);
  return { title: article?.title ?? "News", description: article?.standfirst };
}

/** Rough reading time, shown so readers can judge the commitment before starting. */
function readingMinutes(article: NewsArticle) {
  const words = article.body
    .map((block) =>
      block.type === "list" ? block.items.join(" ") : "text" in block ? block.text : "",
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [articles, areas] = await Promise.all([
    getCollection<NewsArticle>("news-articles"),
    getCollection<ThematicArea>("thematic-areas"),
  ]);

  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const areaTitle = (areaSlug: string) =>
    areas.find((area) => area.slug === areaSlug)?.title ?? areaSlug;

  const more = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Newsroom" },
          { label: "News & events", href: "/news" },
          { label: article.title },
        ]}
        eyebrow={article.category}
        title={article.title}
        lead={article.standfirst}
        meta={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
            <time dateTime={article.publishedOn} className="tabular">
              {formatDate(article.publishedOn)}
            </time>
            <span aria-hidden>·</span>
            <span>{readingMinutes(article)} min read</span>
            {article.countries.length > 0 ? (
              <>
                <span aria-hidden>·</span>
                <span>{article.countries.join(", ")}</span>
              </>
            ) : null}
          </div>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article>
            <img
              src={mediaUrl(article.image)}
              alt={article.image.alternativeText ?? ""}
              className="aspect-[16/7] w-full rounded-xl object-cover"
            />
            <div className="mt-9">
              <Prose blocks={article.body} />
            </div>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">About this story</h2>
              <dl className="mt-4 grid gap-3.5 text-[13.5px]">
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Published
                  </dt>
                  <dd className="mt-0.5 tabular">{formatDate(article.publishedOn)}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Type
                  </dt>
                  <dd className="mt-0.5">{article.category}</dd>
                </div>
                {article.thematicAreas.length > 0 ? (
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                      Thematic areas
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {article.thematicAreas.map((areaSlug) => (
                        <Link key={areaSlug} href={`/work/programmes/${areaSlug}`}>
                          <Tag tone="brand">{areaTitle(areaSlug)}</Tag>
                        </Link>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <ButtonLink href="/media-kit" variant="outline" size="sm" className="mt-5 w-full">
                Press enquiries
              </ButtonLink>
            </Card>
          </aside>
        </div>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="Newsroom"
            title="More from ISTC"
            action={
              <ButtonLink href="/news" variant="outline">
                All news
              </ButtonLink>
            }
          />
          <RevealGroup className="grid gap-5 md:grid-cols-3">
            {more.map((item) => (
              <li key={item.slug}>
                <Card interactive className="group flex h-full flex-col p-5">
                  <span className="text-[12px] text-muted tabular">{formatDate(item.publishedOn)}</span>
                  <h3 className="mt-1.5 text-[16px] font-semibold leading-snug">
                    <Link
                      href={`/news/${item.slug}`}
                      className="after:absolute after:inset-0 hover:text-brand-strong"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
                    {item.standfirst}
                  </p>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
