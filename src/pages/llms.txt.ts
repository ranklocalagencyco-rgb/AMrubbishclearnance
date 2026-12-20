/**
 * /llms.txt — structured plain-text summary of the site for large language models.
 *
 * Format follows llmstxt.org: H1 name, a blockquote summary, free prose, then H2 sections.
 * The spec describes H2 sections as link lists; "Key facts" and "Pricing" are bullet lists
 * instead, because the facts an answer engine actually needs about a local trade business
 * (licence number, phone, hours, load prices) are not pages it can go and fetch. The link
 * sections below them are spec-shaped.
 *
 * THIS FILE IS GENERATED FROM THE SAME DATA AS THE PAGES — business.ts, pricing.ts,
 * services.ts, areas.ts, reviews.ts and the two hubs. Never hand-type a price, a phone
 * number or an area into it: if it is not imported, it will go stale the first time the
 * client changes something. The house-clearance registry below throws at build if an area
 * is flagged `hasHouseClearancePage` but has no entry, the same guard the areas hub uses.
 *
 * @astrojs/sitemap indexes pages, not endpoints, so this stays out of sitemap-0.xml on its own
 * (verified after build: 28 URLs, no llms.txt) — it is a summary OF the site, not a page of it.
 */
import type { APIRoute } from "astro";
import { business, addressLine, absoluteUrl } from "../data/business";
import {
  loadPrices,
  additionalCharges,
  specialistRates,
  formatGBP,
  fromPriceText,
  fullPriceText,
} from "../data/pricing";
import { services } from "../data/services";
import { areas } from "../data/areas";
import { hubLines, hubMeta as areaHubMeta } from "../data/areaPages/hub";
import { hubMeta as serviceHubMeta } from "../data/servicePages/hub";
import { googleRating } from "../data/reviews";
import { houseClearanceAreas, hcServiceName, hcPath } from "../data/houseClearancePages/shared";
import { ascotHouseClearance } from "../data/houseClearancePages/ascot";
import { beaconsfieldHouseClearance } from "../data/houseClearancePages/beaconsfield";
import { maidenheadHouseClearance } from "../data/houseClearancePages/maidenhead";
import type { HouseClearancePageData } from "../data/houseClearancePages/types";

/** Local house-clearance page data by area slug — one entry per `hasHouseClearancePage` area. */
const houseClearanceData: Record<string, HouseClearancePageData> = {
  ascot: ascotHouseClearance,
  beaconsfield: beaconsfieldHouseClearance,
  maidenhead: maidenheadHouseClearance,
};

/** Markdown link-list line: "- [Title](absolute url): description". */
const entry = (title: string, path: string, description: string) =>
  `- [${title}](${absoluteUrl(path)}): ${description}`;

const counties = [...new Set(areas.map((a) => a.county))];
const countyList = `${counties.slice(0, -1).join(", ")} and ${counties[counties.length - 1]}`;

const hours = business.openingHoursRows.map((r) => `${r.label} ${r.hours}`).join(", ");

const localPages = houseClearanceAreas.map((area) => {
  const data = houseClearanceData[area.slug];
  if (!data) {
    throw new Error(
      `llms.txt: ${area.name} is flagged hasHouseClearancePage but has no entry in houseClearanceData.`,
    );
  }
  return entry(hcServiceName(area), hcPath(area), data.meta.description);
});

const body = `# ${business.name}

> Licensed rubbish clearance and waste removal for homes and businesses across ${business.primaryLocation}, ${countyList}. Wait and load work is priced by the load from ${fromPriceText}; every other service is quoted after a free survey or from photos. Loading, transport and licensed disposal are included. Open 7 days a week.

${business.name} is an upper-tier licensed waste carrier based in ${business.baseArea}, near ${business.primaryLocation}, working roughly 30 miles around it. Our own team does the loading and carrying, indoors as well as kerbside; the waste goes to a licensed transfer station and the customer gets a waste transfer note. It is the alternative to hiring a skip — no council permit, no loading it yourself, and nothing left sitting on the drive.

Quotes are free and there is no obligation. The fastest way to a price is to send photos by WhatsApp.

## Key facts

- Trading name: ${business.name} (registered as ${business.legalName}, company number ${business.companyNumber} in England and Wales)
- Waste carrier registration: ${business.wasteCarrierRegistration} — ${business.wasteCarrierType}, checkable on the Environment Agency public register at ${business.wasteCarrierRecordUrl}
- Phone: ${business.phone}
- WhatsApp, for photo quotes: ${business.whatsappUrl}
- Email: ${business.email}
- Registered address: ${addressLine}
- Opening hours: ${hours}
- ${business.sameDayLine}
- Google rating: ${googleRating.value.toFixed(1)} from ${googleRating.count} reviews (checked ${googleRating.checkedOn}) — ${business.googleMapsUrl}
- Service area: ${business.primaryLocation} and the ${areas.length} towns listed below, across ${countyList}

## Pricing

The published list below prices our wait and load service, which is sold by the load. Every other service — house, flat, end-of-tenancy, property, office, commercial and garden clearance — is quoted individually after a free survey or from photographs, because the amount leaving a property is not something a list can predict. Quoted prices are fixed in writing before work starts and do not change on the day. The whole list is published at ${absoluteUrl("/prices")}.

Loading, transport and licensed disposal are included in every price.

${loadPrices
  .map((l) => {
    // "Full load" and "full load" are the same words — only gloss the label where it differs.
    const spoken = l.name.toLowerCase() === l.label.toLowerCase() ? "" : ` (${l.name})`;
    return `- ${l.label}${spoken}: ${formatGBP(l.price)}, up to ${l.maxWeightKg.toLocaleString("en-GB")} kg, ${l.labour} of labour included`;
  })
  .join("\n")}

Charged on top of the load price:

${additionalCharges.map((c) => `- ${c.item}: ${c.price}${c.note ? `. ${c.note}` : ""}`).join("\n")}

Heavy clean materials are priced per load or ton instead:

${specialistRates.map((r) => `- ${r.item}: ${r.price}${r.note ? `. ${r.note}` : ""}`).join("\n")}

A whole-house or whole-property clearance is not sold at a list price. It is quoted from photographs or a free walkthrough, and the figure covers labour, loading, transport and licensed disposal, fixed in writing before the work starts. The load prices above apply to wait and load, where a single load runs from ${fromPriceText} to ${fullPriceText} depending on size.

## Services

${entry(serviceHubMeta.heading, "/services", serviceHubMeta.description)}
${services.map((s) => entry(s.pageTitle, s.path, s.description)).join("\n")}

## Areas we cover

${entry(areaHubMeta.heading, "/service-areas", areaHubMeta.description)}
${areas.map((a) => entry(a.pageTitle, a.path, `${a.placeName}. ${hubLines[a.slug]}`)).join("\n")}

## Local house clearance

${localPages.join("\n")}

## Company

${entry("Price list", "/prices", "Every service with its price or its pricing basis: the load prices, the itemised extras, the per-ton rates for soil and hardcore, and which services are quoted after a survey.")}
${entry("Gallery", "/gallery", "Photographs from our own jobs: draggable before-and-after comparisons, plus the single frames and mid-job shots that go with them. No stock photography and no generated images.")}
${entry("About " + business.name, "/about", `How the company works, who does the clearing, and the licences and paperwork behind it.`)}
${entry("Contact and free quote", "/contact", `Phone, WhatsApp, email and an online quote form. ${business.openingHoursDisplay}.`)}

## Optional

${entry("Privacy Policy", "/privacy", "How we handle personal data under UK GDPR.")}
${entry("Terms and Conditions", "/terms", "The terms our clearance work is carried out under.")}
${entry("Cookie Policy", "/cookies", "How to choose or turn off optional Google Analytics cookies.")}
`;

export const GET: APIRoute = () =>
  new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
