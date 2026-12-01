import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import { getPage } from "@/lib/page-helpers";
import type { ThematicArea } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { ButtonLink, Card, Container, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mission & mandate",
  description: "What ISTC exists to do, and how it is set up to do it.",
};

export default async function AboutPage() {
  const [page, areas] = await Promise.all([
    getPage("about"),
    getCollection<ThematicArea>("thematic-areas"),
  ]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }, { label: "Mission & mandate" }]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Mission & mandate"}
        lead={page?.lead}
        actions={
          <ButtonLink href="/about/governance" variant="outline">
            How ISTC is governed
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>{page ? <Prose blocks={page.blocks} /> : null}</div>

          <aside className="grid gap-4">
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Thematic areas</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Tag tone="brand">{area.title}</Tag>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/work/programmes" size="sm" variant="outline" className="mt-4 w-full">
                What we fund
              </ButtonLink>
            </Card>
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Founding documents</h2>
              <p className="mt-2 text-[13px] text-muted">
                The statute and intergovernmental agreements that establish the Center.
              </p>
              <ButtonLink href="/about/documents" size="sm" variant="outline" className="mt-4 w-full">
                Documents & reports
              </ButtonLink>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
