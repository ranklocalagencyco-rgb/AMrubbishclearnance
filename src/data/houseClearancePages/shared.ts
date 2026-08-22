/**
 * Shared helpers for the three local house-clearance pages. Facts only — everything
 * resolves to business.ts, pricing.ts, areas.ts or services.ts; the local copy lives in the
 * per-town files.
 */
import { business } from "../business";
import { areas, getArea, type Area } from "../areas";
import { getService } from "../services";
import { standardProofPoints, standardProcess, notAcceptedStandard } from "../servicePages/shared";
import type { ProofPoint, ProcessStep } from "../servicePages/types";
import type { LocalLink } from "./types";

export { notAcceptedStandard };

/** schema.org serviceType for all three pages. */
export const hcServiceType = "House Clearance";

/** Service entity name: "House Clearance in Ascot". */
export function hcServiceName(area: Area): string {
  return `House Clearance in ${area.name}`;
}

/** Path of a town's local house-clearance page. */
export function hcPath(area: Area): string {
  return `${area.path}/house-clearance`;
}

/** The three towns that have their own house-clearance page (flag lives in areas.ts). */
export const houseClearanceAreas: Area[] = areas.filter((a) => a.hasHouseClearancePage);

/** Same three steps as every other page — the difference is the local note under them. */
export const hcProcess: [ProcessStep, ProcessStep, ProcessStep] = standardProcess;

/** Closing sentence of every local access note (prompt: offer a walkthrough for larger properties). */
export const walkthroughNote = "For larger properties, we can arrange a walkthrough before quoting.";

/**
 * Factual note under the pricing table. Clearance costs are ordinarily met by the estate
 * rather than the executor personally — but that is a question for the estate's solicitor,
 * never for us.
 */
export const estateExpenseNote =
  "Where a house is being cleared as part of an estate, clearance is normally treated as an expense of the estate rather than something the executor pays personally — confirm with your solicitor before you commit to anything.";

/** Standard proof points plus one locally written point. */
export function hcProofPoints(local: ProofPoint): ProofPoint[] {
  return [...standardProofPoints, local];
}

/** The base-area proof point wording, so no page retypes the base or invents a drive time. */
export function basedInPoint(body: string): ProofPoint {
  return { icon: "map-pin", title: `Based in ${business.baseArea}`, body };
}

function serviceLink(slug: string, eyebrow: string, blurb: string): LocalLink {
  const service = getService(slug);
  if (!service) throw new Error(`houseClearancePages: unknown service slug "${slug}"`);
  return { eyebrow, label: service.title, href: service.path, blurb };
}

/**
 * Section 10 — parent area page, the main house-clearance page, property clearance and the
 * other two local house-clearance pages. Built from areas.ts and services.ts so a renamed
 * town or service cannot leave a broken link behind. `extras` adds a further service card
 * where a page needs a specific exit path (e.g. landlords → end of tenancy).
 */
export function relatedLocalLinks(slug: string, extras: LocalLink[] = []): LocalLink[] {
  const area = getArea(slug);
  if (!area) throw new Error(`houseClearancePages: no entry in areas.ts for slug "${slug}"`);

  const parent: LocalLink = {
    eyebrow: area.county,
    label: area.pageTitle,
    href: area.path,
    blurb: `Every clearance service we run in ${area.name} — garden, office, commercial, end of tenancy and wait and load — with the local access and council detail.`,
  };

  const siblings: LocalLink[] = houseClearanceAreas
    .filter((a) => a.slug !== area.slug)
    .map((a) => ({
      eyebrow: a.county,
      label: `House Clearance ${a.name}`,
      href: hcPath(a),
      blurb: `The same service written for ${a.name}: local property types, access and probate practice.`,
    }));

  return [
    parent,
    serviceLink(
      "house-clearance",
      "Service",
      "What a house clearance involves anywhere we work: scope, load sizes, timings and the duty-of-care rules that apply to household waste.",
    ),
    serviceLink(
      "property-clearance",
      "Service",
      "Full property clearance for landlords, executors and agents, including outbuildings, garages and properties being handed over empty.",
    ),
    ...extras,
    ...siblings,
  ];
}

/** Build a single service card for the `extras` argument above. */
export function relatedService(slug: string, blurb: string, eyebrow = "Service"): LocalLink {
  return serviceLink(slug, eyebrow, blurb);
}
