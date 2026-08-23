/**
 * Shared helpers for the 12 area pages. Facts only — everything resolves to business.ts,
 * pricing.ts, areas.ts or services.ts. Local copy lives in the per-area files.
 */
import { business } from "../business";
import { areas, getArea, type Area } from "../areas";
import { services, getService } from "../services";
import { standardProofPoints, standardProcess } from "../servicePages/shared";
import type { ProofPoint, ProcessStep, LocalServiceItem } from "./types";

export { standardProcess };

/**
 * Proximity map from the area build prompt (section 10). Anchor text is
 * "View [page title]", e.g. "View Rubbish Removal Staines".
 */
export const nearbyMap: Record<string, string[]> = {
  maidenhead: ["marlow", "langley", "ascot"],
  staines: ["egham", "chertsey", "datchet"],
  ascot: ["sunningdale", "virginia-water", "gerrards-cross"],
  beaconsfield: ["gerrards-cross", "marlow"],
  langley: ["maidenhead", "datchet", "staines"],
  marlow: ["maidenhead", "beaconsfield"],
  chertsey: ["staines", "egham", "virginia-water"],
  datchet: ["staines", "langley", "egham"],
  egham: ["staines", "virginia-water", "chertsey"],
  "gerrards-cross": ["beaconsfield", "ascot"],
  sunningdale: ["ascot", "virginia-water"],
  "virginia-water": ["sunningdale", "egham", "chertsey"],
};

export function nearbyAreas(slug: string): Area[] {
  return (nearbyMap[slug] ?? []).flatMap((s) => {
    const a = getArea(s);
    return a ? [a] : [];
  });
}

/**
 * schema.org areaServed type — "City" for the larger towns, "Place" for villages and
 * smaller settlements (area build prompt, schema rules).
 */
export const cityAreas = new Set(["maidenhead", "beaconsfield", "staines", "egham", "chertsey"]);
export function areaServedType(slug: string): "City" | "Place" {
  return cityAreas.has(slug) ? "City" : "Place";
}

/** Service entity name follows the CSV keyword: "Rubbish Removal in X" or "Rubbish Clearance in X". */
export function areaServiceName(area: Area): string {
  return /^rubbish removal/i.test(area.keyword)
    ? `Rubbish Removal in ${area.name}`
    : `Rubbish Clearance in ${area.name}`;
}

export const areaServiceType = "Rubbish Clearance and Waste Removal";

/**
 * Lime tagline under every area H1.
 *
 * It used to read "Clearance from £130". That price is a quarter load, not a clearance, and
 * putting it under a heading like "Rubbish Removal Ascot" invited exactly the misreading the
 * client asked us to remove. The load prices now live on /prices.
 */
export const heroTagline = "Free quotes, fixed before we start";

/** Path a "house clearance" intent should route to for this area. */
export function houseClearanceHref(area: Area): string {
  return area.hasHouseClearancePage ? `${area.path}/house-clearance` : "/services/house-clearance";
}

/** Resolve a service slug to its path for this area (local house-clearance page where one exists). */
export function localServiceHref(area: Area, slug: string): string {
  if (slug === "house-clearance") return houseClearanceHref(area);
  const service = getService(slug);
  if (!service) throw new Error(`areaPages: unknown service slug "${slug}"`);
  return service.path;
}

/** Ensures every one of the eight services appears exactly once in a page's service list. */
export function assertAllServices(slug: string, items: LocalServiceItem[]): void {
  const seen = new Set(items.map((i) => i.slug));
  const all = services.map((s) => s.slug);
  const missing = all.filter((s) => !seen.has(s));
  const unknown = [...seen].filter((s) => !all.includes(s));
  if (missing.length || unknown.length || items.length !== all.length) {
    throw new Error(
      `areaPages/${slug}: services list must contain each of the 8 services once (missing: ${missing.join(", ") || "none"}; unknown: ${unknown.join(", ") || "none"})`,
    );
  }
}

/**
 * The proof points every area page shares (licence, insurance, domestic + commercial,
 * disposal, ULEZ, hours) followed by a base-proximity point written per area — never a drive
 * or response time.
 */
export function areaProofPoints(baseLine: string): ProofPoint[] {
  return [
    ...standardProofPoints,
    {
      icon: "map-pin",
      title: `Based in ${business.baseArea}`,
      body: baseLine,
    },
  ];
}

/** Standard three steps with the second step's wording kept identical to the service pages. */
export const areaProcess: [ProcessStep, ProcessStep, ProcessStep] = standardProcess;

/** All area names for coverage copy. */
export const allAreaNames = areas.map((a) => a.name);
