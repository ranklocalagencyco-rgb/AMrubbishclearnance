/**
 * Contact page copy and form configuration — /contact
 * (am-rubbish-clearance-standard-pages-prompt.md).
 *
 * Funnel endpoint: phone first, WhatsApp second, form third. No padding copy.
 * Contact details come from business.ts, prices from pricing.ts, the service list from
 * services.ts — nothing is typed here.
 */
import type { ImageMetadata } from "astro";
import type { TrustBandItem } from "../components/TrustBand.astro";
import { business, absoluteUrl } from "./business";
import { services } from "./services";
import { loadPrices, formatGBP } from "./pricing";

import loadedBulky from "../assets/images/am-rubbish-clearance-loaded-vehicle-bulky-waste-01.jpg";

export const contactMeta = {
  title: `Contact ${business.name.replace(/ Ltd$/, "")} | Free Quotes, Open 7 Days`,
  description:
    `Free rubbish clearance quotes: call ${business.phone}, WhatsApp photos or send the form. ` +
    `Licensed, fully insured, open 7 days across Windsor and Berkshire.`,
};

export const contactHero = {
  eyebrow: "Contact",
  heading: `Contact ${business.name.replace(/ Ltd$/, "")}`,
  tagline: "Free quotes, seven days a week.",
  lead: "Get a free quote for any clearance job. Call us or send the details below.",
  /** REAL photograph — no caption. */
  image: {
    src: loadedBulky,
    alt: "Clearance vehicle fully loaded with bulky household waste ready for removal.",
    position: "center",
  } satisfies { src: ImageMetadata; alt: string; position?: string },
  trustLine: ["Licensed waste carrier", "Fully insured", "Free quotations"],
};

/* ------------------------------------------------------------------ */
/* Section 1b — Pricing summary (TrustBand binding)                    */
/* ------------------------------------------------------------------ */
export const contactPricing = {
  ariaLabel: "Load prices, labour included",
  items: loadPrices.map((load, i): TrustBandItem => ({
    icon: "pound-sterling",
    title: `${load.name.charAt(0).toUpperCase()}${load.name.slice(1)} ${formatGBP(load.price)}`,
    body: `Up to ${load.maxWeightKg.toLocaleString("en-GB")} kg, ${load.labour} labour included.`,
    link: i === loadPrices.length - 1 ? { label: "Full price list", href: "/prices" } : undefined,
  })),
  note: "Load prices for wait and load work, loading and disposal included. Every other service is quoted after a free survey or from your photos — the full list is on our price list.",
};

/* ------------------------------------------------------------------ */
/* Section 2 — Quote form                                              */
/* ------------------------------------------------------------------ */
/**
 * Form endpoint. The site is static, so submissions post to a third-party handler.
 * Default: formsubmit.co addressed to the business email — the first live submission sends an
 * activation email to that inbox which must be confirmed once.
 * <!-- Configure form endpoint before deployment --> (Netlify Forms, Formspree or a custom API
 * can replace this: change `action` and the hidden fields in QuoteForm.astro.)
 */
export const quoteForm = {
  id: "quote-form",
  heading: "Request a free quote",
  hint: "Photos get the fastest, most accurate price.",
  action: `https://formsubmit.co/${business.email}`,
  /** Absolute URL formsubmit redirects to after a successful post. */
  next: absoluteUrl("/thank-you"),
  subject: `Quote request from ${business.name.replace(/ Ltd$/, "")} website`,
  submitLabel: "Send Quote Request",
  serviceOptions: [...services.map((s) => s.title), "Other"],
};

/* ------------------------------------------------------------------ */
/* Section 3 / 4 / 5 — Details, areas, quick links                     */
/* ------------------------------------------------------------------ */
export const contactDetails = {
  heading: "Find us",
  intro: `Based in ${business.baseArea}, collecting across ${business.primaryLocation}, ${business.primaryRegion} and about 30 miles around.`,
};

export const contactAreas = {
  heading: "Where we collect",
  intro:
    `${business.name.replace(/ Ltd$/, "")} covers ${business.primaryLocation} and the towns around it, ` +
    `approximately 30 miles in each direction. If your postcode is not listed, call and ask.`,
};

export const contactQuickLinks = [
  {
    question: "Not sure which service you need?",
    answer: "House, garden, office, commercial, tenancy, flat and wait-and-load clearances, each with prices and what is included.",
    label: "Browse all services",
    href: "/services",
  },
  {
    question: "Check if we cover your area",
    answer: "Twelve towns across Berkshire, Buckinghamshire and Surrey, plus the villages between them.",
    label: "See the areas we cover",
    href: "/service-areas",
  },
];
