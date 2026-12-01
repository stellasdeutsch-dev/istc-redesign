import type { Metadata } from "next";
import { getSingle } from "@/lib/cms";
import { getPage } from "@/lib/page-helpers";
import type { SiteSettings } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Prose from "@/components/Prose";
import { Card, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the ISTC Secretariat, press office and procurement unit.",
};

export default async function ContactPage() {
  const [page, settings] = await Promise.all([getPage("contact"), getSingle<SiteSettings>("site-setting")]);

  const routes = [
    {
      title: "General enquiries",
      description: "Anything that does not fit the routes below.",
      email: settings.email,
    },
    {
      title: "Press & media",
      description: "Interview requests, logo use and visibility questions.",
      email: settings.pressEmail,
    },
    {
      title: "Procurement",
      description: "Tender clarifications and offer submissions.",
      email: settings.procurementEmail,
    },
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow={page?.eyebrow}
        title={page?.title ?? "Contact"}
        lead={page?.lead}
      />

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            {page ? <Prose blocks={page.blocks} /> : null}

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {routes.map((route) => (
                <li key={route.email}>
                  <Card interactive className="h-full p-6">
                    <h2 className="text-[16px] font-semibold">{route.title}</h2>
                    <p className="mt-1.5 text-[13.5px] text-muted">{route.description}</p>
                    <a
                      href={`mailto:${route.email}`}
                      className="mt-3 inline-block text-[14px] font-medium text-brand-strong after:absolute after:inset-0 hover:underline"
                    >
                      {route.email}
                    </a>
                  </Card>
                </li>
              ))}
            </ul>
          </div>

          <aside>
            <Card className="p-6">
              <h2 className="text-[15px] font-semibold">Secretariat</h2>
              <address className="mt-3 space-y-1 text-[14px] not-italic text-muted">
                {settings.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
              <p className="mt-4 text-[14px]">
                <span className="text-muted">Telephone </span>
                <span className="tabular">{settings.phone}</span>
              </p>
              <p className="mt-4 border-t border-border pt-4 text-[13px] text-muted">
                Office hours are 09:00–18:00 Astana time, Monday to Friday.
              </p>
            </Card>
          </aside>
        </div>
      </Container>
    </>
  );
}
