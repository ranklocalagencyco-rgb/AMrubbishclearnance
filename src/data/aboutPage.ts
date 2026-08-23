/**
 * About page copy — /about (am-rubbish-clearance-standard-pages-prompt.md).
 *
 * Trust page: who the business is, what it does, where it works, and the credentials that
 * prove it is legitimate. Tone is factual. Nothing here is invented: no founding story, no
 * years in business, no team or fleet size, no recycling percentages. Every identifier and
 * contact detail is resolved from business.ts, prices from pricing.ts, places from areas.ts.
 */
import type { ImageMetadata } from "astro";
import type { IconName } from "../components/icons";
import type { ProofPanelPoint } from "../components/ProofPanel.astro";
import { business } from "./business";
import { areas } from "./areas";
import { services } from "./services";
import { fromPriceText, fromPrice } from "./pricing";

import brandedVan from "../assets/images/hero-branded-van.jpg";
import loadedVehicle from "../assets/images/feature-loaded-vehicle.jpg";

export interface AboutImage {
  src: ImageMetadata;
  alt: string;
  /**
   * Short name for the photograph, rendered as the <img> title attribute (the browser
   * tooltip). It never replaces `alt`, and AI images say "(illustration)" so a tooltip
   * cannot imply a real job.
   */
  title?: string;
  position?: string;
}

const counties = Array.from(new Set(areas.map((a) => a.county)));
const countyList = `${counties.slice(0, -1).join(", ")} and ${counties[counties.length - 1]}`;
const serviceTitles = services.map((s) => s.title.toLowerCase());
const serviceList = `${serviceTitles.slice(0, -1).join(", ")} and ${serviceTitles[serviceTitles.length - 1]}`;
const townNames = areas.map((a) => a.name);
const townList = `${townNames.slice(0, -1).join(", ")} and ${townNames[townNames.length - 1]}`;

export const aboutMeta = {
  title: `About ${business.name} | Windsor, Berkshire`,
  description:
    `${business.name} is a licensed, insured rubbish clearance company near Windsor. ` +
    `Waste carrier ${business.wasteCarrierRegistration}, Companies House ${business.companyNumber}.`,
};

export const aboutHero = {
  eyebrow: "About us",
  heading: `About ${business.name.replace(/ Ltd$/, "")}`,
  tagline: "Licensed, insured and local.",
  lead:
    `${business.name} is a licensed rubbish clearance and waste removal company based in ${business.baseArea}, ` +
    `on the edge of ${business.primaryLocation}. We clear houses, gardens, offices and commercial premises for ` +
    `domestic and commercial customers across ${countyList}, roughly 30 miles around ${business.primaryLocation}.`,
  /** REAL photograph — the approved cropped van. <!-- REAL IMAGE PREFERRED --> */
  image: {
    src: brandedVan,
    alt: "AM Rubbish Clearance branded van parked on a residential street.",
    title: "AM Rubbish Clearance branded van",
    /* Vertical — see the brandedVan note in servicePages/images.ts. */
    position: "center 16%",
  } satisfies AboutImage,
};

/* ------------------------------------------------------------------ */
/* Section 2 — Who is AM Rubbish Clearance? (AI-citable)               */
/* ------------------------------------------------------------------ */
export const aboutBusiness = {
  heading: "Who is AM Rubbish Clearance?",
  capsule:
    `${business.name} is a professional, licensed rubbish clearance company based in ${business.baseArea}, ` +
    `next to ${business.primaryLocation} in ${business.primaryRegion}. It serves domestic and commercial ` +
    `customers across ${countyList}.`,
  paragraphs: [
    `The work covers eight clearance services: ${serviceList}. Wait and load is sold at a published ` +
      `price by the load, from ${fromPriceText} for a ${fromPrice.name}. Every other service is quoted ` +
      `individually after a free survey or from photos, with loading and licensed disposal included ` +
      `and no hidden charges.`,
    `Operating from ${business.baseArea}, the team covers ${business.primaryLocation} and the towns around it, ` +
      `including ${townList}, and the villages in between, approximately 30 miles in each direction.`,
    `Customers range from homeowners clearing a garage, loft or garden to landlords and letting agents turning ` +
      `a property round between tenancies, executors and families handling a bereavement clearance, and ` +
      `businesses emptying offices, shops and units. Quotations are free, usually from a few photos or a short ` +
      `description, and the business is open seven days a week.`,
  ],
};

/* ------------------------------------------------------------------ */
/* Section 3 — Credentials                                             */
/* ------------------------------------------------------------------ */
export interface Credential {
  icon: IconName;
  label: string;
  value: string;
  detail: string;
  link?: { label: string; href: string; external?: boolean };
}

export const aboutCredentials = {
  heading: "Our credentials",
  capsule:
    `${business.name} is an Environment Agency registered waste carrier, is fully insured and is a registered ` +
    `limited company. Each of these can be checked independently.`,
  items: [
    {
      icon: "shield-check",
      label: "Licensed waste carrier",
      value: `Registration ${business.wasteCarrierRegistration}`,
      detail: `${business.wasteCarrierType}, listed on the Environment Agency public register.`,
      link: { label: "Check on the EA register", href: business.eaRegisterUrl, external: true },
    },
    {
      icon: "clipboard-check",
      label: "Fully insured",
      value: "Public liability and employer's liability",
      detail: "Cover for domestic and commercial clearance work.",
    },
    {
      icon: "file-text",
      label: "Registered company",
      value: `Companies House ${business.companyNumber}`,
      detail: `${business.name}, registered in England and Wales.`,
      link: { label: "View on Companies House", href: business.companiesHouseUrl, external: true },
    },
    {
      icon: "truck",
      label: "ULEZ / Euro 6-compliant vehicles",
      value: "Meets London emission zone requirements",
      detail: "Collections inside the Ultra Low Emission Zone run on compliant vehicles.",
    },
    {
      icon: "recycle",
      label: "Responsible disposal",
      value: "Sorted for recycling where possible",
      detail: "Everything we collect goes to licensed waste facilities. Nothing is fly-tipped.",
    },
  ] satisfies Credential[],
};

/* ------------------------------------------------------------------ */
/* Section 3b — How to check a licence (Cluster D, AI-citable)         */
/* ------------------------------------------------------------------ */
export const aboutLicenceCheck = {
  heading: "How do I check a rubbish clearance company is licensed?",
  capsule:
    `Search the Environment Agency's public register of waste carriers, brokers and dealers by company name or ` +
    `registration number. ${business.name} is registration ${business.wasteCarrierRegistration}.`,
  dutyOfCare:
    `Householders have a legal duty of care for their waste. If rubbish you hand to an unlicensed carrier is ` +
    `fly-tipped, you can be fined even though someone else dumped it: fixed penalties of up to £600, or an ` +
    `unlimited fine on conviction. Always use a registered carrier, ask for the registration number before the ` +
    `collection, and keep a record of who took the waste and when.`,
  steps: [
    "Open the Environment Agency register of waste carriers, brokers and dealers.",
    `Search by business name or by registration number (${business.wasteCarrierRegistration}).`,
    "Check the name and registration type match the company quoting you.",
  ],
};

/* ------------------------------------------------------------------ */
/* Section 4 — How we work (ProofPanel)                                */
/* ------------------------------------------------------------------ */
export const aboutProcess = {
  eyebrow: "How we work",
  heading: "How we handle your clearance",
  accent: "Quoted from photos. Cleared with care.",
  points: [
    {
      icon: "camera",
      title: "A clear quote first",
      body: "Send photos or a short description and you get a price for the load before anything is booked. What we quote is what you pay.",
    },
    {
      icon: "clock",
      title: "On time, on site",
      body: "We arrive when agreed, do all the lifting and loading ourselves, and leave the space swept and clear.",
    },
    {
      icon: "recycle",
      title: "Sorted, then disposed of properly",
      body: "Waste is sorted for recycling where possible and taken to licensed facilities as a registered carrier.",
    },
    {
      icon: "heart",
      title: "Sensitive clearances handled with care",
      body: "Probate and bereavement clearances are handled discreetly and at your pace, with anything you want kept set aside.",
    },
  ] satisfies ProofPanelPoint[],
  /** REAL photograph — no caption. */
  image: {
    src: loadedVehicle,
    alt: "Clearance vehicle loaded with household items, packaging and bagged waste ready for disposal.",
    title: "Clearance vehicle loaded and ready for disposal",
    position: "center",
  } satisfies AboutImage,
};

/* ------------------------------------------------------------------ */
/* Section 5 / 6 — Areas and services                                  */
/* ------------------------------------------------------------------ */
export const aboutAreas = {
  heading: "Where we work",
  intro:
    `We are based in ${business.baseArea} and work across ${business.primaryLocation}, ${business.primaryRegion} and ` +
    `the surrounding area, approximately 30 miles in each direction, including these towns:`,
};

export const aboutServices = {
  heading: "What we clear",
  intro: "Eight services, all quoted in writing before we start and carried out by the same licensed, insured team.",
};

/* ------------------------------------------------------------------ */
/* Section 7 — Soft CTA                                                */
/* ------------------------------------------------------------------ */
export const aboutCta = {
  heading: "Get in touch",
  body:
    `Send a few photos or describe the job and we will come back with a free quote. ` +
    `${business.openingHoursShort}.`,
  primary: { label: "Request a quote", href: "/contact" },
};
