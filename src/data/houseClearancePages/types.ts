/**
 * Local house-clearance page model — one object per
 * /service-areas/{area}/house-clearance page (Ascot, Beaconsfield, Maidenhead).
 *
 * Section order is fixed by am-rubbish-clearance-local-house-clearance-page-prompt.md and
 * rendered by src/components/area/HouseClearancePage.astro:
 *
 *   1 Hero → Facts strip → 2 Local need → 2b Pricing → 3 What is included →
 *   4 Probate and bereavement → 5 How it works → 6 Access and property →
 *   7 Before and after → 8 Why AM → 9 FAQ → 10 Related services and areas → 11 Final CTA.
 *
 * These pages are not the /services/house-clearance page with a town name swapped in, and
 * not the parent area page with a service name swapped in. The service page explains what a
 * house clearance involves; the area page explains what clearance services are available
 * locally; these explain why house clearance works differently in this specific place.
 *
 * Rules that apply to every field:
 *  - Town name, county, page title and path come from areas.ts; NAP, hours, licence and
 *    same-day wording from business.ts; prices from pricing.ts. Never retyped here.
 *  - Every local claim traces to that town's research brief (research/{slug}.md).
 *  - No drive times, response times, job counts, case studies, guarantees or invented prices.
 *  - Legal-adjacent answers carry a "speak to your solicitor" framing; nothing states what
 *    an executor may or may not do.
 *  - Sections 2, 3, 4, 6 and 9 must stay substantially different across the three local pages
 *    and the main house-clearance service page.
 */
import type { ServiceImage, IncludedRow, ProofPoint, FaqItem } from "../servicePages/types";
import type { AccessPoint } from "../areaPages/types";

export type { ServiceImage, IncludedRow, ProofPoint, FaqItem, AccessPoint };

/** A card in section 10 — parent area page, service pages and the sibling local pages. */
export interface LocalLink {
  /** Small label above the title, e.g. the county or "Service". */
  eyebrow: string;
  label: string;
  href: string;
  blurb: string;
}

export interface HouseClearancePageData {
  /** Area slug from areas.ts — the page lives at `${area.path}/house-clearance`. */
  slug: string;
  meta: {
    /** <title> without the brand suffix (added by the renderer). */
    title: string;
    /** ≤160 characters, unique per page. */
    description: string;
  };
  hero: {
    /**
     * The visible H1. Defaults to meta.title, which is right whenever the SEO title is a clean
     * service-and-place phrase. Set it when the title carries a price hook that must not appear
     * as a heading — the page states it is quoted after a survey, so the H1 cannot say "from".
     */
    heading?: string;
    /** Exactly two sentences, leading with this town's dominant house-clearance driver. */
    lead: string;
    /** Full-bleed PageHero band, roughly 2.3:1 — a 3:4 photograph shows about a third of its
     *  height here, so pick a frame that survives the crop. <!-- REAL IMAGE PREFERRED --> */
    image: ServiceImage;
  };
  need: {
    /** "When do you need a house clearance in [Area]?" */
    heading: string;
    /** Under 50 words; locally specific and signposts the probate cluster. */
    capsule: string;
    paragraphs: string[];
    /** 4:3 slot. */
    image: ServiceImage;
  };
  pricing: {
    /** "How much does house clearance cost in [Area]?" */
    heading: string;
    capsule: string;
    /** One-sentence estate-expense note with a solicitor caveat (shared.ts). */
    note: string;
    /** Sizing line under the survey band (PricingQuote). Client-confirmed facts only. */
    typical?: string;
  };
  included: {
    /** The primary AI citation target on the page. */
    heading: string;
    intro: string;
    /** 8–10 rows; at least two or three unique to this town. */
    rows: IncludedRow[];
    notAccepted: string;
  };
  probate: {
    /** "Probate and bereavement house clearance in [Area]" */
    heading: string;
    /** Two sentences, rendered as the first paragraph — calm, no price, no urgency. */
    capsule: string;
    paragraphs: string[];
    points: string[];
    /** Soft CTA only. No WhatsApp, no photo-quote microcopy, no price. */
    cta: { label: string; href: string };
  };
  process: {
    /** "How a house clearance in [Area] works" */
    heading: string;
    intro: string;
    /** Local note under the three steps; ends with the walkthrough offer (shared.ts). */
    accessNote: string;
  };
  access: {
    /** Question-form H2 — the key local differentiator. */
    heading: string;
    capsule: string;
    points: AccessPoint[];
  };
  beforeAfter: {
    heading: string;
    intro: string;
  };
  why: {
    heading: string;
    /** Lime second line. Defaults to servicePages/shared.ts → whyAccent. */
    accent?: string;
    capsule: string;
    points: ProofPoint[];
    image: ServiceImage;
  };
  faq: {
    heading: string;
    intro: string;
    /** ≥8 items; answers two sentences maximum, first sentence answers the question. */
    items: FaqItem[];
  };
  related: {
    heading: string;
    intro: string;
    items: LocalLink[];
  };
  cta: {
    /** "Need a house clearance in [Area]?" */
    heading: string;
    /** Lime second line. */
    subheading: string;
    body: string;
  };
}
