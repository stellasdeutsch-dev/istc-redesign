import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import { getPage } from "@/lib/page-helpers";
import type { ThematicArea } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { ButtonLink, Card, Container, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Research funding",
  description: "Open calls for collaborative research proposals across four thematic areas.",
};

export default async function FundingPage() {
  const [page, areas] = await Promise.all([
    getPage("opportunities-funding"),
    getCollection<ThematicArea>("thematic-areas"),
  ]);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get involved", href: "/opportunities" },
          { label: "Research funding" },
        ]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Research funding"}
        lead={page?.lead}
        actions={
          <ButtonLink href="/work/programmes" variant="outline">
            See thematic areas
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>{page ? <Prose blocks={page.blocks} /> : null}</div>

          <aside>
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Fundable areas</h2>
              <ul className="mt-3 grid gap-1.5">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Tag tone="brand">{area.title}</Tag>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-[13px] text-muted">
                Proposals outside these areas are not assessed. If you are unsure, ask the Secretariat
                before you write the concept note.
              </p>
              <ButtonLink href="/contact" size="sm" variant="outline" className="mt-4 w-full">
                Ask the Secretariat
              </ButtonLink>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
