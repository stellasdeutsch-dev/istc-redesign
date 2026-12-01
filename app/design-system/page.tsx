import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RevealGroup from "@/components/RevealGroup";
import {
  ButtonLink,
  Card,
  Container,
  EmptyState,
  Section,
  SectionHeading,
  StatusTag,
  Tag,
  buttonClass,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Design system",
  description: "Tokens, type scale and components used across the ISTC redesign.",
};

const colourGroups = [
  {
    title: "Surfaces",
    tokens: [
      { name: "bg", className: "bg-bg", note: "Page background" },
      { name: "bg-sunken", className: "bg-bg-sunken", note: "Alternating section bands" },
      { name: "surface", className: "bg-surface", note: "Cards, panels" },
      { name: "surface-muted", className: "bg-surface-muted", note: "Table headers, inset rows" },
    ],
  },
  {
    title: "Brand & accent",
    tokens: [
      { name: "brand", className: "bg-brand", note: "Primary actions" },
      { name: "brand-strong", className: "bg-brand-strong", note: "Hover, link text" },
      { name: "brand-deep", className: "bg-brand-deep", note: "Inverted bands" },
      { name: "accent", className: "bg-accent", note: "Emphasis, urgency" },
    ],
  },
  {
    title: "Status",
    tokens: [
      { name: "success", className: "bg-success", note: "Open, active" },
      { name: "warning", className: "bg-warning", note: "Attention" },
      { name: "border", className: "bg-border", note: "Hairlines" },
      { name: "border-strong", className: "bg-border-strong", note: "Interactive outlines" },
    ],
  },
];

const typeScale = [
  { label: "Display", className: "text-[38px] sm:text-[52px] font-semibold", sample: "Multilateral science" },
  { label: "H1 / page title", className: "text-[30px] sm:text-[38px] font-semibold", sample: "Tenders & procurement" },
  { label: "H2 / section", className: "text-[22px] sm:text-[28px] font-semibold", sample: "Four thematic areas" },
  { label: "H3 / card title", className: "text-[17px] font-semibold", sample: "Water Purification Innovation" },
  { label: "Body", className: "text-[16px]", sample: "ISTC funds and delivers research in complex environments." },
  { label: "Small / meta", className: "text-[13px] text-muted", sample: "Published 28 May 2026 · 4 min read" },
];

export default function DesignSystemPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Design system" }]}
        eyebrow="About this prototype"
        title="Design system"
        lead="Every colour is a semantic role rather than a hue, so light and dark themes are one set of decisions. Components below are the real ones the site renders."
      />

      <Container className="py-10 sm:py-14">
        <section>
          <h2 className="text-[22px] font-semibold">Colour roles</h2>
          <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-muted">
            Components never reference a hex value. They reference a role — <code>surface</code>,{" "}
            <code>brand</code>, <code>accent</code> — and the theme decides what that resolves to.
            Switching the theme with the control in the header re-points every token at once.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {colourGroups.map((group) => (
              <Card key={group.title} className="p-5">
                <h3 className="text-[15px] font-semibold">{group.title}</h3>
                <ul className="mt-3 grid gap-2.5">
                  {group.tokens.map((token) => (
                    <li key={token.name} className="flex items-center gap-3">
                      <span
                        className={`h-9 w-9 shrink-0 rounded-lg border border-border ${token.className}`}
                        aria-hidden
                      />
                      <span className="min-w-0">
                        <code className="block text-[12.5px] font-medium">{token.name}</code>
                        <span className="block text-[12px] text-muted">{token.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-[22px] font-semibold">Type scale</h2>
          <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-muted">
            Poppins for display, Inter for everything else. Inter carries the small sizes and the
            tabular figures used in tables. Body copy is 16px — v1 set most of its text at 13.5px,
            which is below comfortable reading size for continuous prose.
          </p>

          <Card className="mt-6 divide-y divide-border">
            {typeScale.map((step) => (
              <div key={step.label} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:gap-8">
                <p className="w-40 shrink-0 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                  {step.label}
                </p>
                <p className={step.className}>{step.sample}</p>
              </div>
            ))}
          </Card>
        </section>
      </Container>

      <Section tone="sunken">
        <Container>
          <SectionHeading eyebrow="Components" title="The building blocks" />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Buttons</h3>
              <p className="mt-1.5 text-[13.5px] text-muted">
                One primary action per view. Accent is reserved for the single most important call to
                action on a page.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <ButtonLink href="/design-system">Primary</ButtonLink>
                <ButtonLink href="/design-system" variant="accent">Accent</ButtonLink>
                <ButtonLink href="/design-system" variant="outline">Outline</ButtonLink>
                <ButtonLink href="/design-system" variant="ghost">Ghost</ButtonLink>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className={buttonClass("primary", "sm")}>Small</span>
                <span className={buttonClass("primary", "md")}>Medium</span>
                <span className={buttonClass("primary", "lg")}>Large</span>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Tags and status</h3>
              <p className="mt-1.5 text-[13.5px] text-muted">
                Status carries a word and a shape as well as a colour, so it survives greyscale and
                colour-blindness.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <StatusTag status="open" />
                <StatusTag status="closed" />
                <Tag tone="brand">CBRN &amp; Security</Tag>
                <Tag tone="accent">Closes in 6 days</Tag>
                <Tag tone="warning">Under review</Tag>
                <Tag>Water</Tag>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Form controls</h3>
              <p className="mt-1.5 text-[13.5px] text-muted">
                Every control has a visible label or an explicit accessible name; placeholder text is
                never the only label.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                    Search
                  </span>
                  <input
                    type="search"
                    placeholder="Project number or country"
                    className="h-10 rounded-lg border border-border bg-surface px-3 text-sm focus:border-brand focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-muted">
                    Thematic area
                  </span>
                  <select
                    defaultValue=""
                    className="h-10 rounded-lg border border-border bg-surface px-3 text-sm focus:border-brand focus:outline-none"
                  >
                    <option value="">All areas</option>
                    <option>CBRN &amp; Security</option>
                  </select>
                </label>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-[16px] font-semibold">Empty state</h3>
              <p className="mt-1.5 text-[13.5px] text-muted">
                Every filterable list has one, and it says what to do next rather than only what went
                wrong.
              </p>
              <div className="mt-4">
                <EmptyState
                  title="No projects match those filters"
                  hint="Try removing a filter, or search for a project number such as GE-2506."
                />
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Motion"
            title="What moves, and why"
            lead="Motion is used to explain a change, never to decorate one. Every effect below is opt-in per element and disappears entirely when a reader asks for reduced motion."
          />
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {[
              ["Scroll reveal", "Sections and list items fade up as they enter the viewport, staggered by 70ms and capped at 350ms so long lists still settle quickly."],
              ["Hero entrance", "Copy and image animate on load rather than on scroll, since they are already in view. Four steps, 80ms apart."],
              ["Counting statistics", "Figures count up the first time they are seen. The resting state is always the real number, so a statistic can never be left showing zero."],
              ["Result transitions", "Filtered lists re-animate when the filter set changes, which makes the change legible instead of an instant swap the eye can miss."],
              ["Micro-interactions", "Cards lift 2px on hover, arrows nudge forward, buttons compress slightly on press, and the header gains a shadow once the page scrolls."],
              ["Route changes", "Page content cross-fades on navigation, which also restarts entrance animations for the page being entered."],
            ].map(([title, detail]) => (
              <li key={title}>
                <Card className="h-full p-5">
                  <h3 className="text-[15px] font-semibold">{title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{detail}</p>
                </Card>
              </li>
            ))}
          </RevealGroup>

          <Card className="mt-6 p-6">
            <h3 className="text-[16px] font-semibold">Three rules the motion layer enforces</h3>
            <ol className="mt-3 grid gap-2.5 text-[14px] leading-relaxed text-muted">
              <li>
                <span className="font-medium text-text">Reduced motion removes it, not softens it.</span>{" "}
                Under <code>prefers-reduced-motion: reduce</code>, every entrance state is skipped
                and content renders finished.
              </li>
              <li>
                <span className="font-medium text-text">No JavaScript, no hidden content.</span>{" "}
                Hidden starting states are scoped to <code>html.js</code>, a class added by an inline
                script. If the script never runs, nothing was ever hidden.
              </li>
              <li>
                <span className="font-medium text-text">A reveal that never fires is still readable.</span>{" "}
                Reveals are driven by an IntersectionObserver with a rect-measuring fallback on
                scroll, resize and layout change — and print forces everything visible.
              </li>
            </ol>
          </Card>
        </Container>
      </Section>

      <Section tone="sunken">
        <Container>
          <SectionHeading
            eyebrow="Accessibility"
            title="Rules the components enforce"
            lead="These are not aspirations — they are properties of the shared components, so pages get them by default."
          />
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {[
              ["Colour is never the only signal", "Status, urgency and validation all carry a word or a shape alongside the colour."],
              ["Visible focus everywhere", "A single :focus-visible ring, including for links inside cards."],
              ["Contrast floors", "Body text at 7:1 or better, muted text at 4.5:1, interactive borders at 3:1 — in both themes."],
              ["Skip link", "First tab stop on every page jumps straight to the main region."],
              ["Landmarks and headings", "One h1 per page; header, nav, main and footer are real landmarks."],
              ["Live result counts", "Filter results announce their count through aria-live, so keyboard and screen-reader users know the list changed."],
              ["Reduced motion", "prefers-reduced-motion disables transitions and smooth scrolling."],
              ["Tables that read", "Row headers are th scope=\"row\", every table has a caption for screen readers."],
            ].map(([title, detail]) => (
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
