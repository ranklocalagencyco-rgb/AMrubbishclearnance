/**
 * Canonical business data — AM Rubbish Clearance Ltd.
 *
 * This is the ONLY place NAP (Name, Address, Phone) data is defined.
 * Every component, page and schema builder must import from here.
 * Never hard-code the phone number, address or company identifiers elsewhere.
 *
 * NAP REQUIRES GBP CONFIRMATION BEFORE DEPLOYMENT
 * The display format of name, address and primary phone must be checked
 * against the live Google Business Profile. Do not silently change:
 *   - "AM Rubbish Clearance Ltd" to "A.M. Rubbish Clearance"
 *   - "Datchet" to "Slough"
 *   - phone, street or postcode formatting
 * Set `napVerified` to true once confirmed.
 */
export const business = {
  name: "AM Rubbish Clearance Ltd",
  legalName: "AMRUBBISHCLEARANCE LTD",
  url: "https://amrubbishclearance.co.uk",
  phone: "01753 978604",
  phoneSecondary: "07857 647238",
  phoneTel: "tel:+441753978604",
  phoneSecondaryTel: "tel:+447857647238",
  /**
   * Email address as printed on the van livery (real photograph). The brief lists
   * the email as TBC - confirm with the client before launch.
   */
  email: "info@amrubbishclearance.co.uk",
  address: {
    street: "145 Horton Road",
    locality: "Datchet",
    region: "Berkshire",
    postalCode: "SL3 9HW",
    country: "GB",
  },
  companyNumber: "13539753",
  wasteCarrierRegistration: "CBDU435706",
  wasteCarrierType: "Carrier, Dealer - Upper Tier",
  openingHours: "Monday-Sunday 06:00-19:00",
  /** Structured hours for schema. Source: current site — confirm against GBP. */
  openingHoursSpec: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "06:00",
    closes: "19:00",
  },
  /** Human-readable hours for UI. */
  openingHoursDisplay: "Monday to Sunday, 6am to 7pm",
  /** Primary market used in page titles and copy. */
  primaryLocation: "Windsor",
  primaryRegion: "Berkshire",
  description:
    "Professional licensed rubbish clearance and waste-removal company serving domestic and commercial customers across Windsor, Berkshire and surrounding areas.",
  /** Absolute URL of the logo in the production build (public/images/logo.jpg). */
  logoUrl: "https://amrubbishclearance.co.uk/images/logo.jpg",
  /**
   * Default Open Graph image. PLACEHOLDER PATH — no asset exists yet.
   * Add public/images/og-default.jpg (1200x630) before launch.
   */
  defaultOgImage: "https://amrubbishclearance.co.uk/images/og-default.jpg",
  napVerified: false, // SET TO TRUE AFTER GBP VERIFICATION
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
