import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import { getPage } from "@/lib/page-helpers";
import type { Document } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { Card, Container, FileIcon } from "@/components/ui";

export const metadata: Metadata = {
  title: "Documents & reports",
  description: "Founding agreements, contractual terms and ISTC policies.",
};

export default async function DocumentsPage() {
  const [page, documents] = await Promise.all([
    getPage("about-documents"),
    getCollection<Document>("documents"),
  ]);

  const categories = Array.from(new Set(documents.map((doc) => doc.category)));

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }, { label: "Documents & reports" }]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Documents & reports"}
        lead={page?.lead}
      />

      <Container className="py-10 sm:py-14">
        {page ? <Prose blocks={page.blocks} /> : null}

        <div className="mt-10 grid gap-10">
          {categories.map((category) => (
            <section key={category}>
              <h2 className="text-[19px] font-semibold">{category}</h2>
              <ul className="mt-4 grid gap-3">
                {documents
                  .filter((doc) => doc.category === category)
                  .map((doc) => (
                    <li key={doc.slug}>
                      <Card interactive className="flex flex-wrap items-center gap-4 p-5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-strong">
                          <FileIcon />
                        </span>
                        <span className="min-w-0 flex-1">
                          <a
                            href="#"
                            className="text-[15px] font-medium after:absolute after:inset-0 hover:text-brand-strong"
                          >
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
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
