import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/cms";
import type { SiteSettings, Tender } from "@/lib/types";
import { daysUntil, deadlineLabel, formatDate } from "@/lib/format";
import { getSingle } from "@/lib/cms";
import PageHeader from "@/components/PageHeader";
import { ButtonLink, Card, Container, FileIcon, StatusTag } from "@/components/ui";

export async function generateStaticParams() {
  const tenders = await getCollection<Tender>("tenders");
  return tenders.map((tender) => ({ slug: tender.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tenders = await getCollection<Tender>("tenders");
  const tender = tenders.find((item) => item.slug === slug);
  return { title: tender?.title ?? "Tender" };
}

export default async function TenderDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [tenders, settings] = await Promise.all([
    getCollection<Tender>("tenders"),
    getSingle<SiteSettings>("site-setting"),
  ]);

  const tender = tenders.find((item) => item.slug === slug);
  if (!tender) notFound();

  const remaining = daysUntil(tender.deadline);
  const urgent = tender.status === "open" && remaining >= 0 && remaining <= 14;

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get involved", href: "/opportunities" },
          { label: "Tenders", href: "/opportunities/tenders" },
          { label: tender.reference },
        ]}
        eyebrow="Procurement"
        title={tender.title}
        meta={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
            <StatusTag status={tender.status} />
            <span className="text-muted tabular">{tender.reference}</span>
            <span aria-hidden className="text-border-strong">·</span>
            <span className="text-muted">{tender.category}</span>
            <span aria-hidden className="text-border-strong">·</span>
            <span className="text-muted">{tender.location}</span>
          </div>
        }
        actions={
          <>
            <ButtonLink href={`mailto:${settings.procurementEmail}?subject=${encodeURIComponent(tender.reference)}`}>
              Submit an offer
            </ButtonLink>
            <ButtonLink href="/opportunities/tenders" variant="outline">
              All tenders
            </ButtonLink>
          </>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            {tender.status === "open" ? (
              <p
                className={`rounded-lg border-l-[3px] px-5 py-4 text-[15px] ${
                  urgent
                    ? "border-accent bg-accent-soft"
                    : "border-brand bg-brand-soft"
                }`}
              >
                <strong className="font-semibold">{deadlineLabel(tender.deadline)}.</strong>{" "}
                Offers must reach {settings.procurementEmail} by {formatDate(tender.deadline)}.
              </p>
            ) : (
              <p className="rounded-lg border-l-[3px] border-border-strong bg-surface-muted px-5 py-4 text-[15px] text-muted">
                This tender closed on {formatDate(tender.deadline)} and is published for reference only.
              </p>
            )}

            <section className="mt-9">
              <h2 className="text-[21px] font-semibold">Description</h2>
              <div className="prose-istc mt-3 text-[16px] leading-relaxed">
                {tender.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="mt-9">
              <h2 className="text-[21px] font-semibold">Scope of work</h2>
              <ul className="prose-istc mt-3 text-[16px] leading-relaxed">
                {tender.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mt-9">
              <h2 className="text-[21px] font-semibold">Who can bid</h2>
              <ul className="prose-istc mt-3 text-[16px] leading-relaxed">
                {tender.eligibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mt-9">
              <h2 className="text-[21px] font-semibold">Tender dossier</h2>
              <ul className="mt-4 grid gap-3">
                {tender.documents.map((doc) => (
                  <li key={doc.title}>
                    <Card interactive className="flex flex-wrap items-center gap-4 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-strong">
                        <FileIcon />
                      </span>
                      <span className="min-w-0 flex-1">
                        <a href="#" className="text-[15px] font-medium after:absolute after:inset-0 hover:text-brand-strong">
                          {doc.title}
                        </a>
                        <span className="mt-0.5 block text-[12.5px] text-muted">{doc.note}</span>
                      </span>
                      <span className="text-[12.5px] text-muted tabular">
                        {doc.format} · {doc.size}
                      </span>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Tender details</h2>
              <dl className="mt-4 grid gap-3.5 text-[13.5px]">
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Reference</dt>
                  <dd className="mt-0.5 tabular">{tender.reference}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Type</dt>
                  <dd className="mt-0.5">{tender.category}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Location</dt>
                  <dd className="mt-0.5">{tender.location}, {tender.country}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Published</dt>
                  <dd className="mt-0.5 tabular">{formatDate(tender.publishedOn)}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Deadline</dt>
                  <dd className="mt-0.5 tabular">{formatDate(tender.deadline)}</dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-border pt-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                  Procurement contact
                </p>
                <p className="mt-1.5 text-[13.5px]">ISTC Procurement Unit</p>
                <a
                  href={`mailto:${settings.procurementEmail}`}
                  className="text-[13.5px] text-brand-strong hover:underline"
                >
                  {settings.procurementEmail}
                </a>
              </div>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
