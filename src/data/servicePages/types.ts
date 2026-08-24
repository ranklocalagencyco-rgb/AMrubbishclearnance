/**
 * Service page content model — one object per /services/{slug} page.
 *
 * Section order is fixed by am-rubbish-clearance-service-page-prompt.md and rendered by
 * src/components/service/ServicePage.astro. Copy lives here so the page files stay thin and
 * every page is guaranteed to share the same components (and the same pricing data).
 *
 * Rules that apply to every field:
 *  - Only client-confirmed facts. No invented prices, counts, awards, guarantees or case studies.
 *  - NAP, hours and identifiers are never typed into copy — import from business.ts.
 *  - AI images are atmosphere only and must never be captioned as a real job or place.
 *  - `confirm: true` on an FAQ emits a <!-- CONFIRM WITH CLIENT --> comment next to a safe answer.
 */
import type { ImageMetadata } from "astro";
import type { IconName } from "../../components/icons";

export interface ServiceImage {
  src: ImageMetadata;
  alt: string;
  /**
   * HTML `title` for the rendered <img> — a short name for the photograph, shown as the
   * browser tooltip. It is NOT a substitute for `alt`: alt describes the picture for people
   * who cannot see it, title names it. Keep them different, keep both factual, and mark AI
   * images "(illustration)" so a tooltip can never imply a real job.
   */
  title?: string;
  /**
   * CSS object-position for tall photos in landscape frames, e.g. "center 35%".
   * In the PageHero band (roughly 2.3:1) the crop is VERTICAL for every source narrower than
   * that, which is all of them — so a horizontal value like "70% center" is silently ignored.
   */
  position?: string;
  /** Real client photograph or AI atmosphere image (never captioned as a job). */
  kind: "real" | "ai";
}

export interface IncludedRow {
  item: string;
  details: string;
}

export interface ProcessStep {
  title: string;
  body: string;
}

export interface BeforeAfterPair {
  title: string;
  before: ServiceImage;
  after: ServiceImage;
}

/**
 * One photograph in the /gallery grid, rendered by src/components/PhotoGrid.astro.
 *
 * `kind: "real"` is narrowed deliberately. The `img` registry in images.ts is declared
 * `satisfies Record<string, ServiceImage>`, so every entry keeps its literal kind — which
 * means spreading an AI image into this type is a COMPILE ERROR, not a review note. The gallery
 * presents photographs as our own work, and CLAUDE.md says AI images are atmosphere only and
 * must never be described as a real job. The type enforces it.
 *
 * `caption` is visible text under the photograph, so it carries the honesty burden: if the
 * frame was taken part-way through a job, or is the same job as another frame on the page,
 * the caption has to say so.
 */
export interface GalleryPhoto extends ServiceImage {
  kind: "real";
  caption: string;
}

export interface ProofPoint {
  /** Lucide icon for the round badge (ProofPanel). Defaults to "check". */
  icon?: IconName;
  title: string;
  body: string;
}

export interface AreaLink {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  /** Wording still to be confirmed with the client — rendered with an HTML comment marker. */
  confirm?: boolean;
}

export interface RelatedService {
  slug: string;
  /** Specific anchor text, e.g. "Garden clearance for overgrown gardens". */
  anchor: string;
  blurb: string;
}

export interface ComparisonRow {
  factor: string;
  waitAndLoad: string;
  skipHire: string;
}

export interface ServicePageData {
  slug: string;
  meta: {
    /** <title> without the brand suffix (added by the page). */
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    /** Exactly two sentences: what + where, licensed operator. */
    lead: string;
    /** Price anchor sentence, e.g. "Clearance from £130". */
    priceAnchor: string;
    /** Lime tagline under the H1. Defaults to the price anchor. */
    tagline?: string;
    image: ServiceImage;
  };
  need: {
    heading: string;
    /** Under 50 words — the primary fan-out answer. */
    capsule: string;
    paragraphs: string[];
    image: ServiceImage;
  };
  pricing: {
    heading: string;
    capsule: string;
    /**
     * Which pricing section the page gets.
     *  "table"  the published load prices describe this service directly — renders PricingTable.
     *           Wait and load only.
     *  "quote"  the job is priced after a free survey or from photos — renders PricingQuote,
     *           which states that and links to /prices. This is the default, because it is true
     *           of every service except wait and load.
     */
    mode?: "table" | "quote";
    variant: "standard" | "garden" | "commercial";
    /** Optional line under the table, e.g. "A full house is priced by load — send photos." */
    note?: string;
  };
  included: {
    heading: string;
    intro: string;
    rows: IncludedRow[];
    notAccepted: string;
  };
  process: {
    heading: string;
    intro: string;
    steps: [ProcessStep, ProcessStep, ProcessStep];
  };
  beforeAfter: {
    heading: string;
    intro: string;
    /** REAL photographs only. null renders labelled placeholder slots. */
    pair: BeforeAfterPair | null;
  };
  /** House and property clearance only — calm, no price anchor, single soft CTA. */
  sensitive?: {
    heading: string;
    paragraphs: string[];
    points: string[];
    cta: { label: string; href: string };
  };
  /** Wait and load only — the skip-hire comparison. */
  comparison?: {
    heading: string;
    capsule: string;
    rows: ComparisonRow[];
    footnote: string;
  };
  why: {
    heading: string;
    /** Lime second line of the heading, e.g. "for a house clearance?". Defaults to shared.ts → whyAccent. */
    accent?: string;
    capsule: string;
    points: ProofPoint[];
    /** Show the duty-of-care explainer aside (house clearance and wait and load). */
    dutyOfCare: boolean;
    image: ServiceImage;
  };
  areas: {
    heading: string;
    intro: string;
    links: AreaLink[];
  };
  faq: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  related: {
    heading: string;
    items: RelatedService[];
  };
  cta: {
    heading: string;
    /** Lime second line. */
    subheading: string;
    body: string;
  };
}
