import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, mediaUrl } from "@/lib/cms";
import type { CommitteeMember } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import { ButtonLink, Card, Container, Tag } from "@/components/ui";

export async function generateStaticParams() {
  const members = await getCollection<CommitteeMember>("committee-members");
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const members = await getCollection<CommitteeMember>("committee-members");
  const member = members.find((item) => item.slug === slug);
  return { title: member?.name ?? "Member", description: member?.position };
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const members = await getCollection<CommitteeMember>("committee-members");
  const member = members.find((item) => item.slug === slug);
  if (!member) notFound();

  const bodyLabel =
    member.body === "governing-board" ? "Governing Board" : "Scientific Advisory Committee";

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About us" },
          { label: "Governance", href: "/about/governance" },
          { label: member.name },
        ]}
        eyebrow={bodyLabel}
        title={member.name}
        lead={member.position}
        actions={
          <ButtonLink href="/about/governance" variant="outline">
            Back to governance
          </ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside>
            {member.photo ? (
              <img
                src={mediaUrl(member.photo)}
                alt=""
                aria-hidden
                className="w-full max-w-[240px] rounded-xl object-cover"
              />
            ) : (
              <div className="flex h-[240px] w-full max-w-[240px] items-center justify-center rounded-xl bg-surface-muted text-[13px] text-muted">
                Photo to be supplied
              </div>
            )}

            <dl className="mt-5 grid gap-3.5 text-[13.5px]">
              <div>
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">Body</dt>
                <dd className="mt-0.5">{bodyLabel}</dd>
              </div>
              {member.basedIn ? (
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Based in
                  </dt>
                  <dd className="mt-0.5">{member.basedIn}</dd>
                </div>
              ) : null}
              {member.memberSince ? (
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Member since
                  </dt>
                  <dd className="mt-0.5">{member.memberSince}</dd>
                </div>
              ) : null}
            </dl>
          </aside>

          <div>
            {member.expertise.length > 0 ? (
              <section>
                <h2 className="text-[17px] font-semibold">Areas of expertise</h2>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {member.expertise.map((item) => (
                    <li key={item}>
                      <Tag tone="brand">{item}</Tag>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {member.currentPosition ? (
              <section className="mt-8">
                <h2 className="text-[17px] font-semibold">Current position</h2>
                <Card className="mt-3 p-5">
                  <p className="text-[15px] font-medium">{member.currentPosition.title}</p>
                  <p className="mt-1 text-[14px] text-muted">{member.currentPosition.detail}</p>
                </Card>
              </section>
            ) : null}

            {member.biography ? (
              <section className="mt-8">
                <h2 className="text-[17px] font-semibold">Biography</h2>
                <p className="prose-istc mt-3 text-[16px] leading-relaxed">{member.biography}</p>
              </section>
            ) : null}

            {member.timeline.length > 0 ? (
              <section className="mt-8">
                <h2 className="text-[17px] font-semibold">Career timeline</h2>
                <ol className="mt-4">
                  {member.timeline.map((entry) => (
                    <li
                      key={`${entry.period}-${entry.title}`}
                      className="grid gap-2 border-b border-border py-4 last:border-0 sm:grid-cols-[140px_minmax(0,1fr)]"
                    >
                      <p className="text-[13.5px] font-medium text-brand-strong tabular">{entry.period}</p>
                      <div>
                        <p className="text-[15px] font-medium">{entry.title}</p>
                        <p className="mt-1 text-[14px] leading-relaxed text-muted">{entry.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {!member.biography && member.timeline.length === 0 ? (
              <p className="mt-8 rounded-xl border border-dashed border-border-strong bg-surface px-6 py-10 text-center text-sm text-muted">
                A full biography for this member is still to be supplied in the CMS.
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </>
  );
}
