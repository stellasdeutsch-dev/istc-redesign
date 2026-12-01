import type { Metadata } from "next";
import { asset, getCollection, getSingle } from "@/lib/cms";
import { getPage } from "@/lib/page-helpers";
import type { MediaAsset, SiteSettings } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import Prose from "@/components/Prose";
import { ButtonLink, Card, Container, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Media kit",
  description: "ISTC logos, visibility guidelines and press contact.",
};

const channels = [
  { name: "LinkedIn", handle: "ISTC International Science and Technology Center", role: "Primary channel", action: "Follow" },
  { name: "Facebook", handle: "@istc.int", role: "Secondary channel", action: "Follow" },
  { name: "YouTube", handle: "@ISTC.1", role: "Video content", action: "Subscribe" },
];

export default async function MediaKitPage() {
  const [page, assets, settings] = await Promise.all([
    getPage("media-kit"),
    getCollection<MediaAsset>("media-assets"),
    getSingle<SiteSettings>("site-setting"),
  ]);

  const groups = [
    { key: "original" as const, title: "ISTC logo", hint: "Use for all ISTC-owned communications." },
    {
      key: "implemented" as const,
      title: "“Implemented by” lockup",
      hint: "Use on EU-funded and partner-funded project communications, alongside the donor logo.",
    },
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Newsroom" }, { label: "Media kit" }]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Media kit"}
        lead={page?.lead}
        actions={
          <ButtonLink href={`mailto:${settings.pressEmail}`}>Contact the press office</ButtonLink>
        }
      />

      <Container className="py-10 sm:py-14">
        {page ? <Prose blocks={page.blocks} /> : null}

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {groups.map((group) => (
            <section key={group.key}>
              <h2 className="text-[19px] font-semibold">{group.title}</h2>
              <p className="mt-1.5 max-w-[52ch] text-[14px] text-muted">{group.hint}</p>
              <ul className="mt-4 grid gap-3">
                {assets
                  .filter((item) => item.group === group.key)
                  .map((item) => (
                    <li key={item.slug}>
                      <Card className="flex flex-wrap items-center gap-4 p-4">
                        <span className="flex h-12 w-[110px] shrink-0 items-center justify-center rounded-lg bg-white">
                          <img
                            src={asset("/img/logo-istc.png")}
                            alt=""
                            aria-hidden
                            className="max-h-8 object-contain"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14.5px] font-medium">{item.title}</span>
                          <span className="mt-0.5 block text-[12.5px] text-muted">{item.description}</span>
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="text-[12px] text-muted tabular">{item.size}</span>
                          <a
                            href="#"
                            className="inline-flex h-8 items-center rounded-lg bg-brand px-3 text-[12.5px] font-medium text-brand-contrast transition hover:bg-brand-strong"
                          >
                            ZIP
                            <span className="sr-only"> — download {item.title}</span>
                          </a>
                        </span>
                      </Card>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading eyebrow="Stay in touch" title="Channels and press contact" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <RevealGroup className="grid gap-4 sm:grid-cols-3">
              {channels.map((channel) => (
                <li key={channel.name}>
                  <Card interactive className="h-full p-5">
                    <h3 className="text-[15px] font-semibold">{channel.name}</h3>
                    <p className="mt-1 text-[12.5px] text-muted">{channel.handle}</p>
                    <p className="mt-3 text-[13px] font-medium">{channel.role}</p>
                    <a
                      href="#"
                      className="mt-1 inline-block text-[13px] text-brand-strong after:absolute after:inset-0 hover:underline"
                    >
                      {channel.action}
                    </a>
                  </Card>
                </li>
              ))}
            </RevealGroup>

            <Card className="p-6">
              <h3 className="text-[15px] font-semibold">Press contact</h3>
              <p className="mt-2 text-[14px]">Jordan C.S. Obry</p>
              <p className="text-[13px] text-muted">Strategic Communication and Public Affairs Advisor</p>
              <a
                href={`mailto:${settings.pressEmail}`}
                className="mt-3 inline-block text-[14px] font-medium text-brand-strong hover:underline"
              >
                {settings.pressEmail}
              </a>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
