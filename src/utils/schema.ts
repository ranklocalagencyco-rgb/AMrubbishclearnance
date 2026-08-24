/**
 * JSON-LD schema builders — AM Rubbish Clearance Ltd.
 *
 * Entity model (see am-rubbish-clearance-schema-identifier-prompt.md):
 *
 *   ONE REAL LOCAL BUSINESS  ->  MULTIPLE REAL SERVICES  ->  DELIVERED ACROSS SERVICE AREAS
 *
 * - Exactly one LocalBusiness entity, @id https://amrubbishclearance.co.uk/#business.
 *   It is emitted in full ONLY on the homepage. Every other page references it by @id.
 * - Service areas are Service + areaServed — never a second LocalBusiness "branch".
 * - ProfessionalService is deprecated and must not be used.
 * - No aggregateRating, review, priceRange, geo or sameAs unless verified data exists.
 * - FAQPage is emitted ONLY when the page visibly renders the same questions and answers
 *   (servicePageSchema `faqs` option) - never for hidden or off-page content.
 * - URL convention: trailingSlash "never". Only the bare domain carries a trailing slash.
 *
 * All NAP values come from src/data/business.ts (NAP verified against GBP 2026-08-21).
 */
import { business, absoluteUrl } from "../data/business";
import { coverageTowns } from "../data/areas";

/* ------------------------------------------------------------------ */
/* Canonical IDs                                                       */
/* ------------------------------------------------------------------ */
export const BUSINESS_ID = `${business.url}/#business` as const;
export const WEBSITE_ID = `${business.url}/#website` as const;

/** Generic JSON-LD node. */
export type SchemaNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  /** Absolute or site-relative URL. Relative paths are resolved against the site origin. */
  url: string;
}

export interface FaqInput {
  question: string;
  answer: string;
}

export interface AreaServedInput {
  /** "City" for towns, "Place" for broader or compound places. */
  type?: "City" | "Place";
  name: string;
}

/** Reference-only pointer to the canonical business. */
export const businessRef = (): SchemaNode => ({ "@id": BUSINESS_ID });

/** Reference-only pointer to the WebSite entity. */
export const websiteRef = (): SchemaNode => ({ "@id": WEBSITE_ID });

/** Normalises a page URL to the canonical absolute form (no trailing slash except root). */
function toAbsolute(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url === `${business.url}/` || url === business.url
      ? `${business.url}/`
      : url.replace(/\/+$/, "");
  }
  return absoluteUrl(url);
}

function pageId(url: string, fragment: string): string {
  const abs = toAbsolute(url);
  return abs === `${business.url}/` ? `${business.url}/#${fragment}` : `${abs}#${fragment}`;
}

/* ------------------------------------------------------------------ */
/* Core entities                                                       */
/* ------------------------------------------------------------------ */

/**
 * The single canonical business entity. Emit in full on the homepage only.
 * Elsewhere use businessRef().
 */
export function buildLocalBusiness(): SchemaNode {
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: business.name,
    alternateName: business.gbpName,
    legalName: business.legalName,
    url: `${business.url}/`,
    telephone: business.phone,
    email: business.email,
    hasMap: business.googleMapsUrl,
    description: business.description,
    logo: business.logoUrl,
    image: business.logoUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    openingHoursSpecification: business.openingHoursSpec.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...spec.days],
      opens: spec.opens,
      closes: spec.closes,
    })),
    areaServed: coverageTowns.map((name) => ({ "@type": "City", name })),
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "Companies House",
        value: business.companyNumber,
      },
      {
        "@type": "PropertyValue",
        propertyID: "Environment Agency Waste Carrier Registration",
        value: business.wasteCarrierRegistration,
      },
    ],
  };
}

export function buildWebSite(): SchemaNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${business.url}/`,
    name: business.name,
    publisher: businessRef(),
    inLanguage: "en-GB",
  };
}

/** Generic WebPage. `url` may be a site-relative path. */
export function buildWebPage(
  url: string,
  name: string,
  description: string,
  options: { breadcrumbId?: string; primaryImage?: string } = {},
): SchemaNode {
  const node: SchemaNode = {
    "@type": "WebPage",
    "@id": pageId(url, "webpage"),
    url: toAbsolute(url),
    name,
    description,
    isPartOf: websiteRef(),
    about: businessRef(),
    inLanguage: "en-GB",
  };
  if (options.breadcrumbId) node.breadcrumb = { "@id": options.breadcrumbId };
  if (options.primaryImage) {
    node.primaryImageOfPage = { "@type": "ImageObject", url: options.primaryImage };
  }
  return node;
}

/**
 * BreadcrumbList. Items are in hierarchy order starting with Home.
 * The @id is derived from the last item's URL (the current page).
 */
export function buildBreadcrumb(items: BreadcrumbItem[]): SchemaNode {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": pageId(last?.url ?? "/", "breadcrumb"),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsolute(item.url),
    })),
  };
}

/**
 * Service entity for core service pages, area pages and area-service pages.
 * Always provided by the canonical business — never a new LocalBusiness.
 */
export function buildService(
  name: string,
  url: string,
  description: string,
  areaServed?: AreaServedInput | AreaServedInput[],
  options: { serviceType?: string } = {},
): SchemaNode {
  const node: SchemaNode = {
    "@type": "Service",
    "@id": pageId(url, "service"),
    name,
    serviceType: options.serviceType ?? name,
    url: toAbsolute(url),
    provider: businessRef(),
  };
  if (description) node.description = description;
  if (areaServed) {
    const list = Array.isArray(areaServed) ? areaServed : [areaServed];
    const mapped = list.map((a) => ({ "@type": a.type ?? "City", name: a.name }));
    node.areaServed = mapped.length === 1 ? mapped[0] : mapped;
  }
  return node;
}

/** CollectionPage for the /services and /service-areas hubs. */
export function buildCollectionPage(
  url: string,
  name: string,
  description: string,
  options: { breadcrumbId?: string; hasPart?: string[] } = {},
): SchemaNode {
  const node: SchemaNode = {
    "@type": "CollectionPage",
    "@id": pageId(url, "webpage"),
    url: toAbsolute(url),
    name,
    description,
    isPartOf: websiteRef(),
    about: businessRef(),
    inLanguage: "en-GB",
  };
  if (options.breadcrumbId) node.breadcrumb = { "@id": options.breadcrumbId };
  if (options.hasPart?.length) {
    node.hasPart = options.hasPart.map((u) => ({ "@type": "WebPage", "@id": pageId(u, "webpage") }));
  }
  return node;
}

/**
 * FAQPage for a visibly rendered FAQ section. Answers must be the same plain text shown on
 * the page (HTML is stripped defensively). Only call from pages that render the FAQ.
 */
export function buildFAQPage(url: string, faqs: FaqInput[]): SchemaNode {
  return {
    "@type": "FAQPage",
    "@id": pageId(url, "faq"),
    url: toAbsolute(url),
    isPartOf: { "@id": pageId(url, "webpage") },
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
      },
    })),
  };
}

export function buildAboutPage(
  url: string,
  options: { name?: string; description?: string; breadcrumbId?: string } = {},
): SchemaNode {
  const node: SchemaNode = {
    "@type": "AboutPage",
    "@id": pageId(url, "webpage"),
    url: toAbsolute(url),
    name: options.name ?? `About ${business.name}`,
    isPartOf: websiteRef(),
    about: businessRef(),
    inLanguage: "en-GB",
  };
  if (options.description) node.description = options.description;
  if (options.breadcrumbId) node.breadcrumb = { "@id": options.breadcrumbId };
  return node;
}

export function buildContactPage(
  url: string,
  options: { name?: string; description?: string; breadcrumbId?: string } = {},
): SchemaNode {
  const node: SchemaNode = {
    "@type": "ContactPage",
    "@id": pageId(url, "webpage"),
    url: toAbsolute(url),
    name: options.name ?? `Contact ${business.name}`,
    isPartOf: websiteRef(),
    about: businessRef(),
    inLanguage: "en-GB",
  };
  if (options.description) node.description = options.description;
  if (options.breadcrumbId) node.breadcrumb = { "@id": options.breadcrumbId };
  return node;
}

/* ------------------------------------------------------------------ */
/* Graph wrapper + page presets                                        */
/* ------------------------------------------------------------------ */

/** Wraps nodes in a single @graph with one @context. */
export function buildGraph(nodes: SchemaNode[]): SchemaNode {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Homepage: full LocalBusiness + WebSite + WebPage. */
export function homepageSchema(name: string, description: string): SchemaNode {
  return buildGraph([
    buildLocalBusiness(),
    buildWebSite(),
    buildWebPage("/", name, description),
  ]);
}

/** Hub pages: CollectionPage + BreadcrumbList. */
export function hubSchema(
  url: string,
  name: string,
  description: string,
  crumbs: BreadcrumbItem[],
  childPaths: string[] = [],
): SchemaNode {
  const breadcrumb = buildBreadcrumb(crumbs);
  return buildGraph([
    buildCollectionPage(url, name, description, {
      breadcrumbId: breadcrumb["@id"] as string,
      hasPart: childPaths,
    }),
    breadcrumb,
  ]);
}

/**
 * Service / area / area-service pages: Service + WebPage + BreadcrumbList
 * (+ FAQPage when `faqs` is passed - only do so when the FAQ is rendered on the page).
 */
export function servicePageSchema(opts: {
  url: string;
  pageName: string;
  description: string;
  serviceName: string;
  serviceType: string;
  areaServed?: AreaServedInput | AreaServedInput[];
  crumbs: BreadcrumbItem[];
  faqs?: FaqInput[];
  primaryImage?: string;
}): SchemaNode {
  const breadcrumb = buildBreadcrumb(opts.crumbs);
  const nodes: SchemaNode[] = [
    buildService(opts.serviceName, opts.url, opts.description, opts.areaServed, {
      serviceType: opts.serviceType,
    }),
    buildWebPage(opts.url, opts.pageName, opts.description, {
      breadcrumbId: breadcrumb["@id"] as string,
      primaryImage: opts.primaryImage,
    }),
    breadcrumb,
  ];
  if (opts.faqs?.length) nodes.push(buildFAQPage(opts.url, opts.faqs));
  return buildGraph(nodes);
}

/**
 * Price list page: WebPage + BreadcrumbList + FAQPage.
 *
 * No Offer, PriceSpecification or priceRange. Only wait and load maps onto a published figure;
 * every other service is quoted after a survey, and marking those up as offers with a price
 * would restate on the page exactly the claim this page exists to remove.
 */
export function pricesPageSchema(opts: {
  url: string;
  pageName: string;
  description: string;
  crumbs: BreadcrumbItem[];
  faqs: FaqInput[];
  primaryImage?: string;
}): SchemaNode {
  const breadcrumb = buildBreadcrumb(opts.crumbs);
  return buildGraph([
    buildWebPage(opts.url, opts.pageName, opts.description, {
      breadcrumbId: breadcrumb["@id"] as string,
      primaryImage: opts.primaryImage,
    }),
    breadcrumb,
    buildFAQPage(opts.url, opts.faqs),
  ]);
}

/**
 * Gallery: ImageGallery + BreadcrumbList.
 *
 * ImageGallery is a subtype of CollectionPage, so this is a CollectionPage that also says what
 * kind of collection it is. Deliberately no per-image ImageObject list — the page carries
 * roughly eighty photographs and nothing consumes that markup, so it would be a hundred nodes
 * of weight for no gain. The primary image is enough to give the page a social preview.
 */
export function galleryPageSchema(opts: {
  url: string;
  pageName: string;
  description: string;
  crumbs: BreadcrumbItem[];
  primaryImage?: string;
}): SchemaNode {
  const breadcrumb = buildBreadcrumb(opts.crumbs);
  const page = buildCollectionPage(opts.url, opts.pageName, opts.description, {
    breadcrumbId: breadcrumb["@id"] as string,
  });
  page["@type"] = "ImageGallery";
  if (opts.primaryImage) {
    page.primaryImageOfPage = { "@type": "ImageObject", url: opts.primaryImage };
  }
  return buildGraph([page, breadcrumb]);
}

/** About page: AboutPage + BreadcrumbList. */
export function aboutPageSchema(description: string): SchemaNode {
  const crumbs: BreadcrumbItem[] = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ];
  const breadcrumb = buildBreadcrumb(crumbs);
  return buildGraph([
    buildAboutPage("/about", { description, breadcrumbId: breadcrumb["@id"] as string }),
    breadcrumb,
  ]);
}

/** Contact page: ContactPage + BreadcrumbList. */
export function contactPageSchema(description: string): SchemaNode {
  const crumbs: BreadcrumbItem[] = [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ];
  const breadcrumb = buildBreadcrumb(crumbs);
  return buildGraph([
    buildContactPage("/contact", { description, breadcrumbId: breadcrumb["@id"] as string }),
    breadcrumb,
  ]);
}

/** Plain WebPage + BreadcrumbList for utility pages (terms, privacy, etc.). */
export function utilityPageSchema(
  url: string,
  name: string,
  description: string,
): SchemaNode {
  const breadcrumb = buildBreadcrumb([
    { name: "Home", url: "/" },
    { name, url },
  ]);
  return buildGraph([
    buildWebPage(url, name, description, { breadcrumbId: breadcrumb["@id"] as string }),
    breadcrumb,
  ]);
}
