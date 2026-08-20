/**
 * The 12 service areas — source: am-rubbish-clearance-site-architecture.csv
 *
 * Tiers follow am-rubbish-clearance-local-area-research-prompt.md (content-production priority):
 *   Tier 1 — dedicated house-clearance demand (also have /service-areas/{slug}/house-clearance pages)
 *   Tier 2 — broader rubbish-removal opportunities
 *   Tier 3 — local coverage depth
 * Tiering is a production priority, not a statement of commercial importance.
 *
 * Windsor is the primary location and is served by the homepage and the core service
 * pages, not by a separate area page.
 */
export type AreaTier = 1 | 2 | 3;
export type County = "Berkshire" | "Buckinghamshire" | "Surrey";

export interface Area {
  /** Town name. */
  name: string;
  /** Town plus county — used for schema areaServed and local copy. */
  placeName: string;
  county: County;
  /** Page title from the CSV. */
  pageTitle: string;
  /** Route slug relative to /service-areas. */
  slug: string;
  /** Full site path, no trailing slash. */
  path: string;
  keyword: string;
  searchVolume: number;
  difficulty: number;
  tier: AreaTier;
  /** Purpose from the CSV. */
  purpose: string;
  /** Whether a dedicated /service-areas/{slug}/house-clearance page exists. */
  hasHouseClearancePage: boolean;
}

export const areas: Area[] = [
  {
    name: "Ascot",
    placeName: "Ascot, Berkshire",
    county: "Berkshire",
    pageTitle: "Rubbish Removal Ascot",
    slug: "ascot",
    path: "/service-areas/ascot",
    keyword: "rubbish removal Ascot",
    searchVolume: 10,
    difficulty: 0,
    tier: 1,
    purpose:
      "Local landing page for Ascot covering all clearance services for residents and businesses",
    hasHouseClearancePage: true,
  },
  {
    name: "Beaconsfield",
    placeName: "Beaconsfield, Buckinghamshire",
    county: "Buckinghamshire",
    pageTitle: "Rubbish Removal Beaconsfield",
    slug: "beaconsfield",
    path: "/service-areas/beaconsfield",
    keyword: "rubbish removal Beaconsfield",
    searchVolume: 10,
    difficulty: 0,
    tier: 1,
    purpose:
      "Local landing page for Beaconsfield capturing strong house clearance demand in an affluent property market",
    hasHouseClearancePage: true,
  },
  {
    name: "Maidenhead",
    placeName: "Maidenhead, Berkshire",
    county: "Berkshire",
    pageTitle: "Rubbish Removal Maidenhead",
    slug: "maidenhead",
    path: "/service-areas/maidenhead",
    keyword: "rubbish removal Maidenhead",
    searchVolume: 30,
    difficulty: 0,
    tier: 1,
    purpose:
      "Local landing page for Maidenhead the second-strongest demand town across house garden and office clearance",
    hasHouseClearancePage: true,
  },
  {
    name: "Datchet",
    placeName: "Datchet, Berkshire",
    county: "Berkshire",
    pageTitle: "Rubbish Clearance Datchet",
    slug: "datchet",
    path: "/service-areas/datchet",
    keyword: "rubbish clearance Datchet",
    searchVolume: 0,
    difficulty: 0,
    tier: 3,
    purpose:
      "Local landing page for Datchet serving the village next to the Windsor base for rapid same-day jobs",
    hasHouseClearancePage: false,
  },
  {
    name: "Staines",
    placeName: "Staines-upon-Thames, Surrey",
    county: "Surrey",
    pageTitle: "Rubbish Removal Staines",
    slug: "staines",
    path: "/service-areas/staines",
    keyword: "rubbish removal Staines",
    searchVolume: 30,
    difficulty: 0,
    tier: 2,
    purpose:
      "Local landing page for Staines a strong-demand town for waste removal and office and tenancy clearances",
    hasHouseClearancePage: false,
  },
  {
    name: "Egham",
    placeName: "Egham, Surrey",
    county: "Surrey",
    pageTitle: "Rubbish Clearance Egham",
    slug: "egham",
    path: "/service-areas/egham",
    keyword: "rubbish clearance Egham",
    searchVolume: 0,
    difficulty: 0,
    tier: 2,
    purpose:
      "Local landing page for Egham serving households students and business parks with all clearance services",
    hasHouseClearancePage: false,
  },
  {
    name: "Gerrards Cross",
    placeName: "Gerrards Cross, Buckinghamshire",
    county: "Buckinghamshire",
    pageTitle: "Rubbish Clearance Gerrards Cross",
    slug: "gerrards-cross",
    path: "/service-areas/gerrards-cross",
    keyword: "rubbish clearance Gerrards Cross",
    searchVolume: 0,
    difficulty: 0,
    tier: 2,
    purpose:
      "Local landing page for Gerrards Cross targeting high-value property and probate clearances in an affluent village",
    hasHouseClearancePage: false,
  },
  {
    name: "Langley",
    placeName: "Langley, Berkshire",
    county: "Berkshire",
    pageTitle: "Rubbish Removal Langley",
    slug: "langley",
    path: "/service-areas/langley",
    keyword: "rubbish removal Langley",
    searchVolume: 10,
    difficulty: 0,
    tier: 3,
    purpose:
      "Local landing page for Langley covering residential and trade waste collections near the Slough corridor",
    hasHouseClearancePage: false,
  },
  {
    name: "Marlow",
    placeName: "Marlow, Buckinghamshire",
    county: "Buckinghamshire",
    pageTitle: "Rubbish Removal Marlow",
    slug: "marlow",
    path: "/service-areas/marlow",
    keyword: "rubbish removal Marlow",
    searchVolume: 10,
    difficulty: 0,
    tier: 2,
    purpose:
      "Local landing page for Marlow covering all clearance services with measurable garden clearance demand",
    hasHouseClearancePage: false,
  },
  {
    name: "Sunningdale",
    placeName: "Sunningdale, Berkshire",
    county: "Berkshire",
    pageTitle: "Rubbish Clearance Sunningdale",
    slug: "sunningdale",
    path: "/service-areas/sunningdale",
    keyword: "rubbish clearance Sunningdale",
    searchVolume: 0,
    difficulty: 0,
    tier: 3,
    purpose:
      "Local landing page for Sunningdale serving large-property and estate clearances in the Ascot belt",
    hasHouseClearancePage: false,
  },
  {
    name: "Virginia Water",
    placeName: "Virginia Water, Surrey",
    county: "Surrey",
    pageTitle: "Rubbish Clearance Virginia Water",
    slug: "virginia-water",
    path: "/service-areas/virginia-water",
    keyword: "rubbish clearance Virginia Water",
    searchVolume: 0,
    difficulty: 0,
    tier: 2,
    purpose:
      "Local landing page for Virginia Water targeting premium household and estate clearances",
    hasHouseClearancePage: false,
  },
  {
    name: "Chertsey",
    placeName: "Chertsey, Surrey",
    county: "Surrey",
    pageTitle: "Rubbish Clearance Chertsey",
    slug: "chertsey",
    path: "/service-areas/chertsey",
    keyword: "rubbish clearance Chertsey",
    searchVolume: 10,
    difficulty: 0,
    tier: 3,
    purpose:
      "Local landing page for Chertsey covering household and commercial clearances south of the M25",
    hasHouseClearancePage: false,
  },
];

/** Areas ordered by search demand, then name — used for "top areas" lists. */
export const areasByDemand: Area[] = [...areas].sort(
  (a, b) => b.searchVolume - a.searchVolume || a.name.localeCompare(b.name),
);

/** Top 6 areas for compact footer lists (paired with a "View all areas" link). */
export const topAreas: Area[] = areasByDemand.slice(0, 6);

/** Areas with a dedicated local house-clearance page. */
export const houseClearanceAreas: Area[] = areas.filter(
  (a) => a.hasHouseClearancePage,
);

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

/**
 * All towns the business covers, including the Windsor base — for coverage copy and
 * the canonical LocalBusiness areaServed. Approx. 30-mile radius from Windsor.
 */
export const coverageTowns: string[] = ["Windsor", ...areas.map((a) => a.name)];
