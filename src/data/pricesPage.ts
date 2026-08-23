/**
 * /prices — the one place on the site that carries the whole price list.
 *
 * CLIENT-DIRECTED 2026-08-23. The load table used to be repeated on every service page under
 * a heading like "How much does house clearance cost?", which reads as a quote for the whole
 * house. It is not: the published load prices map 1:1 onto WAIT AND LOAD and nothing else.
 * Every other service is priced after a free survey or from photos.
 *
 * So the list lives here once, and every other page links to it. The order below is the
 * client's: the load list first, then the itemised extras, then each service beneath the list
 * with either a real price or "£Quote" against it.
 *
 * NO VAT WORDING ANYWHERE. The reference page the client sent carries an "all prices exclude
 * VAT" footnote; he instructed us on 2026-08-21 to keep VAT and ICO registration off the site
 * entirely, so our footnote covers what is included and that quoted work is fixed in writing.
 *
 * Every figure resolves from src/data/pricing.ts. Never type a price into this file.
 */
import { services, getService } from "./services";
import { business } from "./business";
import {
  fromPriceText,
  fullPriceText,
  fromWeightText,
  fullWeightText,
  hardcoreRate,
  soilRate,
} from "./pricing";

export const pricesPath = "/prices";

/** Rendered in the price column for anything not on the published list. */
export const QUOTE = "£Quote";
/** The basis line that goes with it. */
const SURVEY = "Free survey or photos";

export interface PriceRow {
  /** Service slug from services.ts — the row is rendered as a link to that page. */
  slug?: string;
  /** Row label. Defaults to the service title when `slug` is set. */
  label?: string;
  /** Price column. `QUOTE` for survey-priced work, otherwise a value from pricing.ts. */
  price: string;
  /** How that price is arrived at. */
  basis: string;
}

export interface PriceGroup {
  title: string;
  /** One line under the group title — who the group is for. */
  intro: string;
  rows: PriceRow[];
}

export const meta = {
  title: "Clearance Prices",
  description: `Published load prices from ${fromPriceText}, itemised extras and per-ton rates. Every clearance service priced, with free surveys and quotes fixed in writing.`,
};

export const hero = {
  eyebrow: "Published prices",
  heading: "Clearance Prices",
  tagline: "Loading, transport and licensed disposal included.",
  lead: `One page with every price on it. Wait and load runs off the published load list below. Clearances — houses, flats, offices, gardens — are quoted individually after a free survey or from photos you send us, because a price for "a house clearance" means nothing until we have seen what is in it.`,
};

export const loadSection = {
  eyebrow: "The load list",
  heading: "Priced by the Load, Published Up Front",
  intro:
    "Waste is priced by how much of the van it fills, not by the hour and not by the room. These are the prices a wait and load job is charged at.",
  note: `A quarter load holds roughly what fits in a small car boot several times over — up to ${fromWeightText}. A full load is a van filled to the headboard, up to ${fullWeightText}.`,
};

export const extrasSection = {
  eyebrow: "On top of the load price",
  heading: "Itemised Extras and Heavy Materials",
  intro:
    "A handful of items cost more to dispose of than general waste, so they are charged separately rather than hidden in the load price. Heavy clean materials are priced by weight instead of by volume.",
};

export const matrixSection = {
  eyebrow: "Every service",
  heading: "What Each Service Costs",
  intro:
    "Wait and load is charged straight off the list above. Everything else is quoted for the job in front of us — free, with no obligation, and fixed in writing before anyone starts.",
  footnote: `Loading, transport and licensed disposal are included in every price. Services shown as ${QUOTE} are priced individually after a free survey or from your photos, and the price is fixed in writing before we start. Nothing changes on the day.`,
};

export const priceGroups: PriceGroup[] = [
  {
    title: "Wait and load",
    intro: "The published list applies directly. You pay for the space your waste takes up.",
    rows: [
      {
        slug: "wait-and-load",
        price: fromPriceText,
        basis: `By load size, ${fromPriceText} to ${fullPriceText}`,
      },
      {
        label: "Single items and part loads",
        price: fromPriceText,
        basis: "Quarter load minimum",
      },
    ],
  },
  {
    title: "Household clearance",
    intro:
      "Priced by the number of loads that leave the property, which we work out from photos or a free walk-round before quoting.",
    rows: [
      { slug: "house-clearance", price: QUOTE, basis: SURVEY },
      { slug: "flat-clearance", price: QUOTE, basis: SURVEY },
      { slug: "end-of-tenancy-clearance", price: QUOTE, basis: SURVEY },
      { slug: "property-clearance", price: QUOTE, basis: SURVEY },
    ],
  },
  {
    title: "Business and trade",
    intro:
      "Quoted from a walk-round, a floor plan or a video, with waste transfer notes issued for every collection.",
    rows: [
      { slug: "office-clearance", price: QUOTE, basis: SURVEY },
      { slug: "commercial-clearance", price: QUOTE, basis: SURVEY },
    ],
  },
  {
    title: "Garden and heavy materials",
    intro:
      "Mixed garden waste is quoted by load. Clean soil and clean hardcore are far heavier than general waste, so they are priced by weight instead.",
    rows: [
      { slug: "garden-clearance", price: QUOTE, basis: SURVEY },
      { label: "Clean hardcore", price: hardcoreRate, basis: "By weight, per load or ton" },
      { label: "Clean soil", price: soilRate, basis: "By weight, per load or ton" },
    ],
  },
];

/*
 * Coverage guard. If a ninth service is added to services.ts it must appear on the price list;
 * silently missing it is exactly the failure this page exists to fix. Mirrors the same throw
 * in area/ServicePriority.astro.
 */
const listedSlugs = priceGroups.flatMap((g) => g.rows.map((r) => r.slug).filter(Boolean));
for (const service of services) {
  const count = listedSlugs.filter((slug) => slug === service.slug).length;
  if (count !== 1) {
    throw new Error(
      `pricesPage: "${service.slug}" appears ${count} times in priceGroups — every service must be listed exactly once.`,
    );
  }
}
for (const slug of listedSlugs) {
  if (!getService(slug as string)) {
    throw new Error(`pricesPage: "${slug}" is not a service in services.ts.`);
  }
}

export const faq = {
  heading: "How Our Pricing Works",
  intro:
    "The load list is fixed and published. Everything else is quoted, and these are the questions people ask about the difference.",
  items: [
    {
      question: "Why is house clearance not a fixed price?",
      answer: `Because two houses of the same size can hold completely different amounts. Clearance is priced by the number of loads that leave the property, so a fixed figure published in advance would be a guess. We look at photos or come out for a free walk-round, work out the loads, and give you one price for the whole job before anything is moved.`,
    },
    {
      question: "What does subject to survey actually mean?",
      answer: `It means we price the job after seeing it, not before. The survey is free, takes a few minutes, and carries no obligation — you can send photos by WhatsApp instead if that is quicker. Either way you get a firm figure in writing, not an hourly rate that climbs on the day.`,
    },
    {
      question: "Is the quote fixed, or can it go up?",
      answer: `It is fixed. Once we have quoted the job from the survey or your photos, that is the price you pay, provided what we collect is what we were shown. If you add to the job on the day we will tell you what it changes before we load it, never after.`,
    },
    {
      question: "Do you charge for a survey or a quote?",
      answer: `No. Surveys and quotes are free across ${business.primaryLocation} and the surrounding areas, with no obligation to book. ${business.sameDayLine}`,
    },
    {
      question: "Which jobs are charged at the published load prices?",
      answer: `Wait and load, and single items or part loads. Those are the jobs where you are simply buying space in the van, so the list applies directly: ${fromPriceText} for a quarter load up to ${fullPriceText} for a full load, with loading and licensed disposal included.`,
    },
    {
      question: "What is the fastest way to get a price?",
      answer: `Photos. Send a few phone pictures of each room, pile or area by WhatsApp and we will come back with a price the same day in most cases. Photos beat a description every time, because we can see access, volume and anything that needs separate disposal.`,
    },
  ],
};
