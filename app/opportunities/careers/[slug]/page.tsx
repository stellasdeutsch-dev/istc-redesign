import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/cms";
import type { Job } from "@/lib/types";
import { deadlineLabel, formatDate } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import { ButtonLink, Card, Container } from "@/components/ui";

export async function generateStaticParams() {
  const jobs = await getCollection<Job>("jobs");
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const jobs = await getCollection<Job>("jobs");
  return { title: jobs.find((job) => job.slug === slug)?.title ?? "Vacancy" };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const jobs = await getCollection<Job>("jobs");
  const job = jobs.find((item) => item.slug === slug);
  if (!job) notFound();

  const facts = [
    ["Location", job.location],
    ["Contract", job.contractType],
    ["Eligibility", job.eligibility],
    ["Experience", job.experience],
    ["Working hours", job.workingHours],
    ["Applications close", formatDate(job.closingDate)],
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get involved", href: "/opportunities" },
          { label: "Careers", href: "/opportunities/careers" },
          { label: job.title },
        ]}
        eyebrow="Vacancy"
        title={job.title}
        lead={`${job.location} · ${job.contractType}`}
        meta={
          <p className="text-[13px] font-medium text-accent-strong">{deadlineLabel(job.closingDate)}</p>
        }
        actions={
          <ButtonLink href="#apply">How to apply</ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            {job.sections.map((section) => (
              <section key={section.heading} className="mb-9 last:mb-0">
                <h2 className="text-[21px] font-semibold">{section.heading}</h2>
                {section.body ? (
                  <p className="prose-istc mt-3 text-[16px] leading-relaxed">{section.body}</p>
                ) : null}
                {section.items ? (
                  <ul className="prose-istc mt-3 text-[16px] leading-relaxed">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <section id="apply" className="scroll-mt-24 rounded-xl border-l-[3px] border-accent bg-accent-soft px-6 py-5">
              <h2 className="text-[17px] font-semibold">How to apply</h2>
              <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed">{job.applyNote}</p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">At a glance</h2>
              <dl className="mt-4 grid gap-3.5 text-[13.5px]">
                {facts.map(([term, value]) => (
                  <div key={term}>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                      {term}
                    </dt>
                    <dd className="mt-0.5">{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
