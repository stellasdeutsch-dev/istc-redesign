import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import type { Document, Tender } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import TenderExplorer from "@/components/TenderExplorer";
import { Card, Container, FileIcon, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tenders & procurement",
  description: "Open procurement opportunities for suppliers and service providers.",
};

export default async function TendersPage() {
  const [tenders, documents] = await Promise.all([
    getCollection<Tender>("tenders"),
    getCollection<Document>("documents"),
  ]);

  const conditions = documents.filter((doc) => doc.category === "General conditions");
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get involved", href: "/opportunities" },
          { label: "Tenders & procurement" },
        ]}
        eyebrow="Get involved"
        title="Tenders & procurement"
        lead="Procurement opportunities open to qualified suppliers and service providers. All tenders are subject to ISTC procurement rules and applicable donor regulations."
      />

      <Container className="py-10 sm:py-14">
        <TenderExplorer tenders={tenders} today={today} />
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="Before you bid"
            title="General conditions of contract"
            lead="These documents apply to every ISTC tender and must be read before submitting an offer."
          />
          <RevealGroup className="grid gap-3">
            {conditions.map((doc) => (
              <li key={doc.slug}>
                <Card interactive className="flex flex-wrap items-center gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-strong">
                    <FileIcon />
                  </span>
                  <span className="min-w-0 flex-1">
                    <a href="#" className="text-[15px] font-medium after:absolute after:inset-0 hover:text-brand-strong">
                      {doc.title}
                    </a>
                    <span className="mt-0.5 block text-[13px] text-muted">{doc.description}</span>
                  </span>
                  <span className="text-[12.5px] text-muted tabular">
                    {doc.format} · {doc.size}
                  </span>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
