import type { Metadata } from "next";
import { getCollection, mediaUrl } from "@/lib/cms";
import { getPage } from "@/lib/page-helpers";
import type { Partner, Project } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import Prose from "@/components/Prose";
import { Card, Container, Section, SectionHeading, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Partners & collaboration",
  description: "Government agencies, research universities and specialist centres delivering ISTC projects.",
};

export default async function PartnersPage() {
  const [page, partners, projects] = await Promise.all([
    getPage("about-partners"),
    getCollection<Partner>("partners"),
    getCollection<Project>("projects"),
  ]);

  const contributing = Array.from(
    new Set(projects.flatMap((project) => project.contributingPartners)),
  ).sort();
  const implementing = Array.from(
    new Set(projects.map((project) => project.implementingPartner)),
  ).sort();

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }, { label: "Partners & collaboration" }]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Partners & collaboration"}
        lead={page?.lead}
      />

      <Container className="py-10 sm:py-14">
        {page ? <Prose blocks={page.blocks} /> : null}

        <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
          {partners.map((partner) => (
            <li key={partner.slug}>
              <Card className="flex h-full flex-col p-6">
                <div className="flex h-[96px] items-center justify-center rounded-lg bg-white px-4">
                  <img
                    src={mediaUrl(partner.logo)}
                    alt={`${partner.name} logo`}
                    className="max-h-[60px] object-contain"
                  />
                </div>
                <h2 className="mt-4 text-[17px] font-semibold">{partner.name}</h2>
                <p className="mt-1 text-[12.5px] text-muted">
                  {partner.kind} · {partner.country}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{partner.description}</p>
              </Card>
            </li>
          ))}
        </RevealGroup>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="On current projects"
            title="Who funds and who delivers"
            lead="Contributing partners fund the work. Implementing partners run it on the ground."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-[15px] font-semibold">Contributing partners</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {contributing.map((name) => (
                  <li key={name}>
                    <Tag tone="brand">{name}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="text-[15px] font-semibold">Implementing partners</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {implementing.map((name) => (
                  <li key={name}>
                    <Tag>{name}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
