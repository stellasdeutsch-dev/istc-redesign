import type { Metadata } from "next";
import Link from "next/link";
import { getCollection } from "@/lib/cms";
import type { Job } from "@/lib/types";
import { deadlineLabel, formatDate } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import { ArrowIcon, Card, Container, EmptyState, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Careers",
  description: "Open roles at the ISTC Secretariat.",
};

export default async function CareersPage() {
  const jobs = await getCollection<Job>("jobs");

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get involved", href: "/opportunities" },
          { label: "Careers" },
        ]}
        eyebrow="Get involved"
        title="Careers at ISTC"
        lead="Roles at the Secretariat in Astana. Each vacancy states who is eligible, what the work involves and when applications close."
      />

      <Container className="py-10 sm:py-14">
        {jobs.length === 0 ? (
          <EmptyState
            title="No vacancies open right now"
            hint="New roles are published here and announced through the newsroom."
          />
        ) : (
          <RevealGroup className="grid gap-4">
            {jobs.map((job) => (
              <li key={job.slug}>
                <Card interactive className="group flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-[60ch]">
                    <h2 className="text-[19px] font-semibold">
                      <Link
                        href={`/opportunities/careers/${job.slug}`}
                        className="after:absolute after:inset-0 hover:text-brand-strong"
                      >
                        {job.title}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-[14px] text-muted">
                      {job.location} · {job.contractType} · {job.experience} experience
                    </p>
                    <p className="mt-3 text-[13.5px] text-muted">
                      <span className="font-medium text-text">Eligibility: </span>
                      {job.eligibility}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                    <Tag tone="accent">{deadlineLabel(job.closingDate)}</Tag>
                    <span className="text-[12.5px] text-muted tabular">
                      Closes {formatDate(job.closingDate)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                      View role <ArrowIcon />
                    </span>
                  </div>
                </Card>
              </li>
            ))}
          </RevealGroup>
        )}
      </Container>
    </>
  );
}
