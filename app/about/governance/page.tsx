import type { Metadata } from "next";
import Link from "next/link";
import { getCollection, mediaUrl } from "@/lib/cms";
import type { CommitteeMember, MemberState } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import { ArrowIcon, Card, Container, Section, SectionHeading, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Governance & member states",
  description: "The Governing Board, the Scientific Advisory Committee and the ten member states.",
};

const sections = [
  { id: "governing-board", label: "Governing Board" },
  { id: "advisory-committee", label: "Scientific Advisory Committee" },
  { id: "member-states", label: "Member states" },
];

export default async function GovernancePage() {
  const [members, states] = await Promise.all([
    getCollection<CommitteeMember>("committee-members"),
    getCollection<MemberState>("member-states"),
  ]);

  const board = members.filter((member) => member.body === "governing-board");
  const committee = members.filter((member) => member.body === "scientific-advisory-committee");

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }, { label: "Governance & member states" }]}
        eyebrow="About us"
        title="Governance & member states"
        lead="Three bodies decide what ISTC does: the Governing Board sets policy and funding, the Scientific Advisory Committee provides independent expert advice, and the member states appoint both."
      >
        {/* In-page navigation replaces v1's tabs: all three bodies are on one page,
            so the relationship between them is visible rather than hidden behind clicks. */}
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex rounded-lg border border-border bg-surface px-3.5 py-2 text-[13px] transition hover:border-brand hover:text-brand-strong"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Section id="governing-board" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Decision-making body"
            title="Governing Board"
            lead="The Board sets ISTC policy across all areas. It is made up of representatives from every member state, with one rotating seat for another CIS country that has acceded to the ISTC Agreement. It meets twice a year to approve the budget, set funding criteria and select which proposals to fund."
          />

          {board.map((member) => (
            <Card key={member.slug} className="flex flex-col gap-6 p-6 sm:flex-row sm:p-7">
              {member.photo ? (
                <img
                  src={mediaUrl(member.photo)}
                  alt=""
                  aria-hidden
                  className="h-[150px] w-[150px] shrink-0 rounded-lg object-cover"
                />
              ) : null}
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-accent">
                  {member.role}
                </p>
                <h3 className="mt-1 text-[19px] font-semibold">{member.name}</h3>
                <p className="mt-1 text-[14px] text-muted">{member.position}</p>
                {member.biography ? (
                  <p className="mt-3 max-w-[68ch] text-[14.5px] leading-relaxed">{member.biography}</p>
                ) : null}
              </div>
            </Card>
          ))}
        </Container>
      </Section>

      <Section id="advisory-committee" tone="sunken" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Independent advice"
            title="Scientific Advisory Committee"
            lead="The Committee advises the Governing Board and Executive Director on scientific, technical and programmatic matters. Members serve in a personal capacity, not as representatives of their institutions."
          />

          <RevealGroup className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {committee.map((member) => (
              <li key={member.slug}>
                <Card interactive className="group flex h-full flex-col p-6">
                  {member.photo ? (
                    <img
                      src={mediaUrl(member.photo)}
                      alt=""
                      aria-hidden
                      className="h-16 w-16 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-[11px] text-muted">
                      Photo
                    </span>
                  )}
                  <h3 className="mt-4 text-[17px] font-semibold">
                    <Link
                      href={`/about/governance/members/${member.slug}`}
                      className="after:absolute after:inset-0 hover:text-brand-strong"
                    >
                      {member.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{member.position}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.slice(0, 3).map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-strong">
                    Full biography <ArrowIcon />
                  </span>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section id="member-states" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Members"
            title="Ten member states"
            lead="Each member state appoints a representative to the Governing Board. Representation is equal, regardless of contribution size."
          />

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <caption className="sr-only">ISTC member states and their Governing Board representatives</caption>
              <thead>
                <tr className="bg-surface-muted text-[11.5px] uppercase tracking-[0.06em] text-muted">
                  <th scope="col" className="px-5 py-3 font-semibold">Member state</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Board representative</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Organisation</th>
                </tr>
              </thead>
              <tbody className="text-[14px]">
                {states.map((state) => (
                  <tr key={state.country} className="border-t border-border">
                    <th scope="row" className="px-5 py-3.5 font-medium">
                      <span className="flex items-center gap-3">
                        <img
                          src={mediaUrl(state.flag)}
                          alt=""
                          aria-hidden
                          className="h-7 w-7 rounded-full object-contain"
                        />
                        {state.country}
                      </span>
                    </th>
                    <td className="px-5 py-3.5">{state.representative}</td>
                    <td className="px-5 py-3.5 text-muted">{state.organisation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>
    </>
  );
}
