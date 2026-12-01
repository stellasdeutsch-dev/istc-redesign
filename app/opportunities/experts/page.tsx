import type { Metadata } from "next";
import { getPage } from "@/lib/page-helpers";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { ButtonLink, Card, Container, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Expert roster",
  description: "Join the ISTC roster of independent scientific, technical and management experts.",
};

const expertise = [
  "Chemical safety",
  "Biological safety",
  "Radiological & nuclear (CBRN) security",
  "Environmental protection & water management",
  "Clean energy & climate innovation",
  "International grant law & compliance",
];

export default async function ExpertsPage() {
  const page = await getPage("opportunities-experts");

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get involved", href: "/opportunities" },
          { label: "Expert roster" },
        ]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Expert roster"}
        lead={page?.lead}
        actions={<ButtonLink href="/contact">Apply to join the roster</ButtonLink>}
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>{page ? <Prose blocks={page.blocks} /> : null}</div>

          <aside>
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Expertise we are recruiting</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {expertise.map((item) => (
                  <li key={item}>
                    <Tag tone="brand">{item}</Tag>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-[13px] text-muted">
                Assignments are short and paid. Roster membership does not create an employment
                relationship with ISTC.
              </p>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
