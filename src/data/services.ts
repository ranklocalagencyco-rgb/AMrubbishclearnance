/**
 * The 8 core clearance services — source: am-rubbish-clearance-site-architecture.csv
 *
 * `description` values are PLACEHOLDERS for meta descriptions / schema until final copy
 * is written. They are prefixed "[PLACEHOLDER]" so they cannot slip into production unnoticed.
 */
export interface Service {
  /** Display name used in navigation and headings. */
  title: string;
  /** Page title from the architecture CSV. */
  pageTitle: string;
  /** Short label for compact nav and footer lists. */
  shortTitle: string;
  /** Route slug relative to /services (e.g. "house-clearance"). */
  slug: string;
  /** Full site path, no trailing slash. */
  path: string;
  /** Target keyword from the CSV. */
  keyword: string;
  /** Monthly search volume (DataForSEO, validated). */
  searchVolume: number;
  /** Keyword difficulty. */
  difficulty: number;
  /** schema.org serviceType value. */
  serviceType: string;
  /** Placeholder description — replace with final copy. */
  description: string;
  /** Purpose from the CSV — who the page serves. */
  purpose: string;
  /** Related area slugs from the CSV internal_links column. */
  relatedAreas: string[];
  /** Featured in the homepage services showcase. */
  featured: boolean;
}

export const services: Service[] = [
  {
    title: "House Clearance",
    pageTitle: "House Clearance Windsor",
    shortTitle: "House Clearance",
    slug: "house-clearance",
    path: "/services/house-clearance",
    keyword: "house clearance Windsor",
    searchVolume: 170,
    difficulty: 0,
    serviceType: "House Clearance",
    description:
      "[PLACEHOLDER] Full and part house clearance across Windsor and Berkshire from a licensed, insured local team.",
    purpose:
      "Sales page for full and part house clearances serving homeowners and families handling probate or downsizing",
    relatedAreas: ["beaconsfield", "maidenhead", "ascot"],
    featured: true,
  },
  {
    title: "Garden Clearance",
    pageTitle: "Garden Clearance Windsor",
    shortTitle: "Garden Clearance",
    slug: "garden-clearance",
    path: "/services/garden-clearance",
    keyword: "garden clearance Windsor",
    searchVolume: 10,
    difficulty: 0,
    serviceType: "Garden Clearance",
    description:
      "[PLACEHOLDER] Garden and green waste clearance in Windsor and surrounding areas, loaded and removed by a licensed carrier.",
    purpose:
      "Sales page for garden and green waste clearance serving homeowners and landlords",
    relatedAreas: ["maidenhead", "marlow", "ascot"],
    featured: true,
  },
  {
    title: "Office Clearance",
    pageTitle: "Office Clearance Windsor",
    shortTitle: "Office Clearance",
    slug: "office-clearance",
    path: "/services/office-clearance",
    keyword: "office clearance Windsor",
    searchVolume: 10,
    difficulty: 0,
    serviceType: "Office Clearance",
    description:
      "[PLACEHOLDER] Office furniture and equipment clearance for businesses across Windsor and Berkshire.",
    purpose:
      "Sales page for office furniture and equipment clearance serving businesses and facilities managers",
    relatedAreas: ["staines", "maidenhead", "egham"],
    featured: true,
  },
  {
    title: "Commercial Clearance",
    pageTitle: "Commercial Clearance Windsor",
    shortTitle: "Commercial Clearance",
    slug: "commercial-clearance",
    path: "/services/commercial-clearance",
    keyword: "commercial clearance Windsor",
    searchVolume: 0,
    difficulty: 0,
    serviceType: "Commercial Clearance",
    description:
      "[PLACEHOLDER] Shop, warehouse and commercial unit clearances in Windsor and the surrounding area.",
    purpose:
      "Sales page for shop warehouse and commercial unit clearances serving business owners and commercial agents",
    relatedAreas: ["staines", "langley", "maidenhead"],
    featured: false,
  },
  {
    title: "Wait and Load",
    pageTitle: "Wait and Load Rubbish Removal Windsor",
    shortTitle: "Wait & Load",
    slug: "wait-and-load",
    path: "/services/wait-and-load",
    keyword: "wait and load Windsor",
    searchVolume: 0,
    difficulty: 0,
    serviceType: "Wait and Load Rubbish Removal",
    description:
      "[PLACEHOLDER] Wait and load rubbish removal in Windsor, the skip-hire alternative with no permit and no skip left on the road.",
    purpose:
      "Sales page explaining the skip-hire alternative wait and load service for cost-conscious customers comparing options",
    relatedAreas: ["langley", "datchet", "staines"],
    featured: true,
  },
  {
    title: "End of Tenancy Clearance",
    pageTitle: "End of Tenancy Clearance Windsor",
    shortTitle: "End of Tenancy",
    slug: "end-of-tenancy-clearance",
    path: "/services/end-of-tenancy-clearance",
    keyword: "end of tenancy clearance Windsor",
    searchVolume: 0,
    difficulty: 0,
    serviceType: "End of Tenancy Clearance",
    description:
      "[PLACEHOLDER] End of tenancy clearance for landlords, letting agents and tenants across Windsor and Berkshire.",
    purpose:
      "Sales page for end of tenancy clearances serving landlords letting agents and outgoing tenants",
    relatedAreas: ["staines", "egham", "maidenhead"],
    featured: false,
  },
  {
    title: "Property Clearance",
    pageTitle: "Property Clearance Windsor",
    shortTitle: "Property Clearance",
    slug: "property-clearance",
    path: "/services/property-clearance",
    keyword: "property clearance Windsor",
    searchVolume: 0,
    difficulty: 0,
    serviceType: "Property Clearance",
    description:
      "[PLACEHOLDER] Whole-property clearances for executors, solicitors and estate agents in Windsor and Berkshire.",
    purpose:
      "Sales page for whole-property clearances serving executors solicitors and estate agents",
    relatedAreas: ["ascot", "virginia-water", "sunningdale"],
    featured: false,
  },
  {
    title: "Flat Clearance",
    pageTitle: "Flat Clearance Windsor",
    shortTitle: "Flat Clearance",
    slug: "flat-clearance",
    path: "/services/flat-clearance",
    keyword: "flat clearance Windsor",
    searchVolume: 0,
    difficulty: 0,
    serviceType: "Flat Clearance",
    description:
      "[PLACEHOLDER] Flat and apartment clearances for tenants, landlords and block managers across Windsor.",
    purpose:
      "Sales page for flat and apartment clearances serving tenants landlords and block managers",
    relatedAreas: ["maidenhead", "staines", "langley"],
    featured: false,
  },
];

/** The four services featured in the homepage showcase. */
export const featuredServices = services.filter((s) => s.featured);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
