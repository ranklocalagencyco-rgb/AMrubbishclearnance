/**
 * Canonical business data — AM Rubbish Clearance Ltd.
 *
 * This is the ONLY place NAP (Name, Address, Phone) data is defined.
 * Every component, page and schema builder must import from here.
 * Never hard-code the phone number, address or company identifiers elsewhere.
 *
 * NAP VERIFIED AGAINST GOOGLE BUSINESS PROFILE ON 2026-08-21
 * Checked against the live Google Maps listing (CID 4485936366307449211) and the
 * Companies House record for company 13539753:
 *   - Phone: GBP lists ONE number, 07857 647238. The 01753 landline was removed
 *     from the site at the client's request on 2026-08-21 - do not reintroduce it.
 *   - Address: GBP hides the street address (service-area business). Companies
 *     House and Google's structured listing both give the locality as "Slough"
 *     (145 Horton Road, Slough, Berkshire, SL3 9HW). Datchet is the village the
 *     business is based in and may be used in prose, but the structured address
 *     stays "Slough" so it matches GBP and Companies House.
 *   - Name: GBP shows "A M Rubbish Clearance Ltd"; the website, van livery and
 *     brand use "AM Rubbish Clearance Ltd". The brand spelling is kept for
 *     display and schema `name`; the GBP spelling is emitted as `alternateName`.
 *     Recommended: client edits the GBP name to match the brand.
 *   - Hours: per-day schedule copied from GBP (see `openingHoursSpec`).
 */
export const business = {
  name: "AM Rubbish Clearance Ltd",
  /**
   * Brand name for the <title> suffix only — 4 chars shorter than `name`.
   * Titles have a ~60-char budget and " | AM Rubbish Clearance Ltd" ate 27 of it.
   * Use `name` everywhere else (schema, og:site_name, body copy, legal pages).
   */
  titleSuffix: "AM Rubbish Clearance",
  /** Business name exactly as it appears on Google Business Profile (2026-08-21). */
  gbpName: "A M Rubbish Clearance Ltd",
  legalName: "AMRUBBISHCLEARANCE LTD",
  url: "https://amrubbishclearance.co.uk",
  /** Single public number - matches GBP. */
  phone: "07857 647238",
  phoneTel: "tel:+447857647238",
  /** Email as printed on the van livery - confirmed by the client 2026-08-21. */
  email: "info@amrubbishclearance.co.uk",
  address: {
    street: "145 Horton Road",
    locality: "Slough",
    region: "Berkshire",
    postalCode: "SL3 9HW",
    country: "GB",
  },
  /** Village the business operates from - for prose only ("based in Datchet"). */
  baseArea: "Datchet",
  companyNumber: "13539753",
  /** Public Companies House record for the number above. */
  companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/company/13539753",
  wasteCarrierRegistration: "CBDU435706",
  wasteCarrierType: "Carrier, Dealer - Upper Tier",
  /**
   * Opening hours exactly as published on Google Business Profile (2026-08-21).
   * Monday and Sunday open at 06:30, the rest of the week at 06:00.
   */
  openingHoursSpec: [
    { days: ["Monday"], opens: "06:30", closes: "20:00" },
    { days: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:00", closes: "20:00" },
    { days: ["Saturday"], opens: "06:00", closes: "19:00" },
    { days: ["Sunday"], opens: "06:30", closes: "18:00" },
  ],
  /** Compact line for the top bar, trust strip and CTAs. */
  openingHoursShort: "Open 7 days a week",
  /** Human-readable rows for the footer, contact page and mobile menu. */
  openingHoursRows: [
    { label: "Monday", hours: "6:30am - 8pm" },
    { label: "Tuesday to Friday", hours: "6am - 8pm" },
    { label: "Saturday", hours: "6am - 7pm" },
    { label: "Sunday", hours: "6:30am - 6pm" },
  ],
  /** One-line summary when a single string is needed. */
  openingHoursDisplay: "Open 7 days a week, from 6am (6:30am Mon and Sun)",
  /** Google Maps listing - used for "read our reviews" links. */
  googleMapsUrl: "https://www.google.com/maps?cid=4485936366307449211",
  /** Google "write a review" short link from the client's existing site. */
  googleReviewUrl: "https://g.page/r/CXsZw45bP0E-EBM/review",
  /** WhatsApp click-to-chat on the main mobile number - CLIENT-CONFIRMED channel for photo quotes. */
  whatsappUrl: "https://wa.me/447857647238",
  /** Public Environment Agency register where CBDU435706 can be checked. */
  eaRegisterUrl: "https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers",
  /**
   * The registration record itself on the EA register (verified 2026-08-22: upper-tier
   * carrier/dealer, registered 24/04/2025, expires 02/05/2028). Deep-link to this where a
   * reader is being invited to check OUR number; eaRegisterUrl is the search page for anyone
   * checking a different company.
   */
  wasteCarrierRecordUrl:
    "https://environment.data.gov.uk/public-register/waste-carriers-brokers/registration/CBDU435706",
  /** Same-day collections are CLIENT-CONFIRMED but never guaranteed - use this exact wording. */
  sameDayLine: "Same-day collections available — call to check today's availability.",
  /** Primary market used in page titles and copy. */
  primaryLocation: "Windsor",
  primaryRegion: "Berkshire",
  description:
    "Professional licensed rubbish clearance and waste-removal company serving domestic and commercial customers across Windsor, Berkshire and surrounding areas.",
  /** Absolute URL of the logo in the production build (public/images/logo.webp). */
  logoUrl: "https://amrubbishclearance.co.uk/images/logo.webp",
  /**
   * Default Open Graph image (public/images/og-default.jpg, 1200x630). Deliberately JPEG:
   * several link-preview crawlers (LinkedIn, WhatsApp, older Slack) still do not render WebP,
   * and this file is fetched by those crawlers rather than by a browser, so the format costs
   * nothing on the page. Same reason the per-page og:image is rendered as JPEG.
   */
  defaultOgImage: "https://amrubbishclearance.co.uk/images/og-default.jpg",
  napVerified: true,
  napVerifiedOn: "2026-08-21",
} as const;

export type Business = typeof business;

/** Full single-line address for display and footer use. */
export const addressLine = `${business.address.street}, ${business.address.locality}, ${business.address.region}, ${business.address.postalCode}`;

/**
 * Absolute URL builder — enforces the no-trailing-slash convention.
 * absoluteUrl("/") -> "https://amrubbishclearance.co.uk/"
 * absoluteUrl("/services/house-clearance") -> "https://amrubbishclearance.co.uk/services/house-clearance"
 */
export function absoluteUrl(path: string = "/"): string {
  if (path === "/" || path === "") return `${business.url}/`;
  const clean = path.replace(/\/+$/, "");
  return `${business.url}${clean.startsWith("/") ? clean : `/${clean}`}`;
}
