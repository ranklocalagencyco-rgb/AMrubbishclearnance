/**
 * Area page content model — one object per /service-areas/{slug} page.
 *
 * Section order is fixed by am-rubbish-clearance-area-page-build-prompt.md and rendered by
 * src/components/area/AreaPage.astro:
 *
 *   Hero → Facts strip → Local context → Pricing → Services (locally prioritised) →
 *   How it works → Access & logistics → Property context → Why AM → Service links →
 *   FAQ → Nearby areas → Final CTA.
 *
 * Every local claim on a page must trace to that town's research brief
 * (research/{slug}.md, built from am-rubbish-clearance-local-area-research-prompt.md).
 *
 * Rules that apply to every field:
 *  - Town name, county, page title, keyword and house-clearance flag come from areas.ts —
 *    they are never retyped here (AreaPage reads them from getArea(slug)).
 *  - NAP, hours, licence and same-day wording come from business.ts; prices from pricing.ts.
 *  - No drive times, response times, job counts, reviews, recycling percentages or guarantees.
 *  - Scenarios are narrative situations, never testimonials or claimed jobs.
 *  - AI images are atmosphere only and are never captioned as a real place or job.
 */
import type { IconName } from "../../components/icons";
import type { ServiceImage, ProofPoint, ProcessStep, FaqItem } from "../servicePages/types";

export type { ServiceImage, ProofPoint, ProcessStep, FaqItem };

/** Emphasis from the research brief (section 13): every one of the 8 services appears once. */
export type ServiceEmphasis = "primary" | "secondary" | "supporting";

export interface LocalServiceItem {
  slug: string;
  emphasis: ServiceEmphasis;
  /** One locally specific sentence — why this service matters in this town. */
  line: string;
}

export interface AccessPoint {
  icon: IconName;
  title: string;
  /** Verified local fact plus what it means for the collection. */
  body: string;
}

export interface Scenario {
  title: string;
  /** Narrative, third person, present tense. Not a testimonial, not a claimed job. */
  body: string;
}

export interface AreaPageData {
  slug: string;
  meta: {
    /** <title> without the brand suffix (added by the renderer). */
    title: string;
    /** ≤160 characters, unique per area. */
    description: string;
  };
  hero: {
    /** At most two sentences: what + where, licensed operator. */
    lead: string;
    /** Full-bleed PageHero band, roughly 2.3:1 — a 3:4 photograph shows about a third of its
     *  height here, so pick a frame that survives the crop. <!-- REAL IMAGE PREFERRED --> */
    image: ServiceImage;
  };
  context: {
    /** Question-form H2, e.g. "What type of rubbish clearance do Maidenhead residents need?" */
    heading: string;
    /** Under 50 words, carries at least one local fact. */
    capsule: string;
    paragraphs: string[];
    /** 4:3 slot. <!-- AI ACCEPTABLE --> atmosphere only. */
    image: ServiceImage;
  };
  pricing: {
    /** "How much does rubbish removal cost in [Area]?" */
    heading: string;
    capsule: string;
    note?: string;
    /** Optional sizing line under the survey band (PricingQuote). Client-confirmed facts only. */
    typical?: string;
  };
  services: {
    /** "Clearance services in [Area]" */
    heading: string;
    capsule: string;
    /** All eight services, in local priority order. */
    items: LocalServiceItem[];
  };
  process: {
    /** "How rubbish clearance works in [Area]" */
    heading: string;
    intro: string;
    /** Defaults to the shared three-step process. */
    steps?: [ProcessStep, ProcessStep, ProcessStep];
    /** One verified local access note rendered under the steps. */
    accessNote: string;
  };
  access: {
    /** "What to tell us about your [Area] property" / "Collection access in [Area]" */
    heading: string;
    capsule: string;
    /** Verified facts only. */
    points: AccessPoint[];
  };
  property: {
    /** Question-form H2 about the local housing stock. */
    heading: string;
    /** Two sentences. */
    capsule: string;
    paragraphs: string[];
    /** Two or three narrative scenarios. */
    scenarios: Scenario[];
  };
  why: {
    /** "Why choose AM Rubbish Clearance in [Area]" */
    heading: string;
    /** Lime second line. Defaults to servicePages/shared.ts → whyAccent. */
    accent?: string;
    capsule: string;
    /** Proof points — licence, insurance, domestic + commercial, disposal, ULEZ, hours, base. */
    points: ProofPoint[];
    image: ServiceImage;
  };
  serviceLinks: {
    /** One sentence above the eight links. */
    intro: string;
  };
  faq: {
    /** "[Area] rubbish clearance — frequently asked questions" */
    heading: string;
    intro: string;
    /** ≥8 items, answers ≤2 sentences, ≥4 locally specific. */
    items: FaqItem[];
  };
  nearby: {
    intro: string;
  };
  cta: {
    /** "Ready to clear your [Area] property?" */
    heading: string;
    /** Lime second line. */
    subheading: string;
    body: string;
  };
}
