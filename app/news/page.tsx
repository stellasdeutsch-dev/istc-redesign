import type { Metadata } from "next";
import { getCollection, mediaUrl } from "@/lib/cms";
import type { NewsArticle, ThematicArea } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import NewsExplorer from "@/components/NewsExplorer";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "News & events",
  description: "News, events and publications from ISTC and its partner network.",
};

export default async function NewsPage() {
  const [articles, areas] = await Promise.all([
    getCollection<NewsArticle>("news-articles"),
    getCollection<ThematicArea>("thematic-areas"),
  ]);

  const mediaUrls = Object.fromEntries(
    articles.map((article) => [article.slug, mediaUrl(article.image)]),
  );

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Newsroom" }, { label: "News & events" }]}
        eyebrow="Newsroom"
        title="News & events"
        lead="Announcements, project updates, publications and events from ISTC and its partner network across Central Asia and beyond."
      />
      <Container className="py-10 sm:py-14">
        <NewsExplorer articles={articles} areas={areas} mediaUrls={mediaUrls} />
      </Container>
    </>
  );
}
