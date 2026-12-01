import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import { ButtonLink, Card, Container, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "What changed & why",
  description: "The reasoning behind each change in the ISTC website redesign.",
};

const changes = [
  {
    area: "Information architecture",
    before: "Five top-level items grouped by owning department. “Calls” contained a funding route, a document library, an expert database and a jobs board. Breadcrumbs said “Programmes” where the menu said “Projects”.",
    after: "Four top-level groups organised by visitor intent, with “Get involved” gathering everything that asks something of the visitor. Each menu entry carries a one-line description. Section names are used consistently in menu, breadcrumb and heading.",
  },
  {
    area: "Page headers",
    before: "Every interior page opened with a full-width dark photo banner using the same stock image, labelled “Specimen image — to be replaced”. It carried no information and pushed content below the fold.",
    after: "A text-first header: breadcrumb, eyebrow, H1, and a lead sentence that says what the page is for. Photography is kept for places where it is editorial — the home page and news articles.",
  },
  {
    area: "Filters and lists",
    before: "Filter rows were decorative. Five dropdowns with no applied state, no result count, no sort, and a grid that repeated the same three project records six times.",
    after: "Filters, search and sort work. Active filters appear as removable chips, the result count is announced to assistive technology, and every list has an empty state that says what to try next.",
  },
  {
    area: "Deadlines and status",
    before: "A near deadline was signalled by orange text alone. Closed rows were greyed to the point of failing contrast.",
    after: "Every deadline is also stated in words — “Closes in 6 days”. Status pills combine a word, a shape and a colour, so meaning survives greyscale, colour-blindness and screen readers.",
  },
  {
    area: "Typography",
    before: "Body copy at 13.5px throughout, with justified paragraphs on project pages and line lengths past 110 characters at desktop width.",
    after: "16px body copy on a defined scale, left-aligned, capped at 68 characters. Inter carries small text and tabular figures in tables; Poppins stays for display.",
  },
  {
    area: "Dead ends",
    before: "The header search box did nothing. Seven navigation entries had no page at all.",
    after: "Search covers projects, tenders, news, vacancies, thematic areas and pages. Every navigation entry resolves to a real page; where copy is pending, the page says so in place rather than 404-ing.",
  },
  {
    area: "Content model",
    before: "Copy was hard-coded in components — a wording change meant a developer and a deploy.",
    after: "All content is fetched through one CMS layer. Editors work in Strapi; the site reads the same shapes from a JSON seed when no CMS is connected.",
  },
  {
    area: "Motion",
    before: "The interface was entirely static: nothing signalled that a filter had changed the list, and hover states were instant colour swaps.",
    after: "Content reveals as it scrolls into view, statistics count up, filtered results re-animate so the change is visible, and cards, buttons and the header respond to interaction. Every effect is skipped under prefers-reduced-motion, and no starting state can leave content hidden if JavaScript never runs.",
  },
  {
    area: "Themes and preferences",
    before: "Light only, with no reduced-motion handling.",
    after: "Light and dark themes built from the same semantic tokens, defaulting to the operating system preference, plus full prefers-reduced-motion support.",
  },
];

const openQuestions = [
  ["Thematic area count", "The original page text says “three priority areas” while showing four cards. The redesign says four. Worth confirming which is correct."],
  ["Hero photography", "The current hero shows a disaster scene. For an organisation whose stated purpose is peaceful scientific cooperation, imagery showing the science and the people may serve the message better."],
  ["Project records", "The seed contains nine distinct projects so that filtering is demonstrable. Real records should replace them before launch."],
  ["Member organisations", "Board representatives are listed without their organisations, which the original design left as “The name of the organization”."],
];

export default function RedesignNotesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "What changed & why" }]}
        eyebrow="About this prototype"
        title="What changed & why"
        lead="This site is a redesign of the ISTC website built from the same content. Each change below states the problem it addresses, so the reasoning can be reviewed rather than taken on trust."
        actions={
          <>
            <ButtonLink href="/wireframes" variant="outline">
              Wireframes & IA
            </ButtonLink>
            <ButtonLink href="/design-system" variant="outline">
              Design system
            </ButtonLink>
          </>
        }
      />

      <Container className="py-10 sm:py-14">
        <RevealGroup className="grid gap-5">
          {changes.map((change, index) => (
            <li key={change.area}>
              <Card className="p-6 sm:p-7">
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-semibold text-accent tabular">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-[19px] font-semibold">{change.area}</h2>
                </div>
                <dl className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                      Problem
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{change.before}</dd>
                  </div>
                  <div>
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-accent">
                      Change
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-relaxed">{change.after}</dd>
                  </div>
                </dl>
              </Card>
            </li>
          ))}
        </RevealGroup>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="Still open"
            title="Decisions that need ISTC input"
            lead="These are content questions rather than design ones, and were left as they are rather than guessed at."
          />
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {openQuestions.map(([title, detail]) => (
              <li key={title}>
                <Card className="h-full p-5">
                  <h3 className="text-[15px] font-semibold">{title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{detail}</p>
                </Card>
              </li>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
