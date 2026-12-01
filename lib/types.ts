/**
 * Content model. Every type here mirrors a Strapi content type one-to-one —
 * the JSON in /content is shaped exactly like a Strapi v5 REST response, so
 * pointing the site at a live Strapi instance is an environment change only.
 * Schemas live in /strapi/schemas.
 */

export type StrapiMedia = {
  id: number;
  url: string;
  alternativeText: string | null;
  width?: number;
  height?: number;
};

export type StrapiEntry = {
  id: number;
  documentId: string;
};

export type Link = { label: string; href: string; description?: string };

export type SiteSettings = StrapiEntry & {
  name: string;
  fullName: string;
  tagline: string;
  addressLines: string[];
  phone: string;
  email: string;
  pressEmail: string;
  procurementEmail: string;
  releaseNote: string;
};

export type NavGroup = {
  label: string;
  href: string;
  summary?: string;
  links: Link[];
};

export type Navigation = StrapiEntry & {
  primary: NavGroup[];
  utility: Link[];
  footerColumns: { title: string; links: Link[] }[];
};

export type Stat = { value: string; label: string; detail: string };

export type AudiencePath = {
  audience: string;
  title: string;
  description: string;
  href: string;
  cta: string;
};

export type HomePage = StrapiEntry & {
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  heroImage: StrapiMedia;
  heroPrimaryCta: Link;
  heroSecondaryCta: Link;
  stats: Stat[];
  missionStatement: string;
  audiencePaths: AudiencePath[];
  memberStatesIntro: string;
};

export type MemberState = StrapiEntry & {
  country: string;
  representative: string;
  organisation: string;
  flag: StrapiMedia;
  joined: string;
};

export type CommitteeMember = StrapiEntry & {
  slug: string;
  name: string;
  body: "governing-board" | "scientific-advisory-committee";
  role: string;
  position: string;
  expertise: string[];
  basedIn: string | null;
  memberSince: string | null;
  photo: StrapiMedia | null;
  biography: string | null;
  currentPosition: { title: string; detail: string } | null;
  timeline: { period: string; title: string; detail: string }[];
};

export type ThematicArea = StrapiEntry & {
  slug: string;
  title: string;
  accent: string;
  surface: string;
  icon: StrapiMedia;
  summary: string;
  whyItMatters: string;
  focus: string;
  topics: string[];
};

export type Project = StrapiEntry & {
  slug: string;
  code: string;
  title: string;
  summary: string;
  status: "open" | "closed";
  thematicAreas: string[];
  countries: string[];
  leadCountry: string;
  budget: string;
  startDate: string;
  endDate: string;
  updatedOn: string;
  contributingPartners: string[];
  associatePartners: string[];
  implementingPartner: string;
  image: StrapiMedia;
  executiveSummary: string;
  objectives: string;
  expectedResults: string;
  activities: { type: string; rationale: string; contribution: string; tone: string }[];
  testimonials: { name: string; role: string; organisation: string; quote: string }[];
};

export type Tender = StrapiEntry & {
  slug: string;
  reference: string;
  title: string;
  category: "Goods" | "Services" | "Consultancy";
  status: "open" | "closed";
  country: string;
  location: string;
  publishedOn: string;
  deadline: string;
  description: string[];
  scope: string[];
  eligibility: string[];
  documents: { title: string; format: string; size: string; note: string }[];
};

export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string };

export type NewsArticle = StrapiEntry & {
  slug: string;
  title: string;
  category: string;
  publishedOn: string;
  countries: string[];
  image: StrapiMedia;
  standfirst: string;
  format: "read" | "watch";
  thematicAreas: string[];
  body: ArticleBlock[];
};

export type Job = StrapiEntry & {
  slug: string;
  title: string;
  location: string;
  contractType: string;
  eligibility: string;
  experience: string;
  schedule: string;
  workingHours: string;
  closingDate: string;
  sections: { heading: string; body?: string; items?: string[] }[];
  applyNote: string;
};

export type Partner = StrapiEntry & {
  slug: string;
  name: string;
  kind: string;
  country: string;
  logo: StrapiMedia;
  description: string;
};

export type Document = StrapiEntry & {
  slug: string;
  title: string;
  category: string;
  format: string;
  size: string;
  description: string;
};

export type MediaAsset = StrapiEntry & {
  slug: string;
  group: "original" | "implemented";
  title: string;
  description: string;
  size: string;
};

export type ExpertiseTag = { label: string; tone: string };

export type Page = StrapiEntry & {
  slug: string;
  title: string;
  eyebrow: string;
  lead: string;
  blocks: ArticleBlock[];
};
