/**
 * Homepage content — the single place to edit copy, images and ordering for the
 * homepage sections. Components under src/components/home/ are presentation only.
 *
 * Section order (matches the approved Homepage.png mockup):
 *   Hero → Trust strip → Services → Published prices → Before & after → Why choose → Reviews → Final CTA
 *
 * CONTENT RULES (from the brief):
 *  - Only verified business facts are used: licensed waste carrier (CBDU435706), fully
 *    insured, domestic + commercial, free quotes, open 7 days, ULEZ / Euro 6 vehicles,
 *    ~30-mile coverage from Windsor, sensitive bereavement clearances.
 *  - No invented reviews, statistics, awards, guarantees, recycling percentages or
 *    same-day promises. Where the mockup showed one of those ("Same Day Service",
 *    "we recycle 90%", "Rated Excellent on Trustpilot") it has been replaced with an
 *    allowed fact or left for real data (reviews.ts).
 *  - NAP (phone, address, hours) is never typed here — components read it from business.ts.
 *
 * IMAGE RULES:
 *  - *-ai.jpg files are AI-generated SUPPORTING images from the client-approved AI
 *    library. They are atmosphere, not proof: no captions, and never described as a
 *    real job, location or customer.
 *  - Every other image is a genuine client photograph (see the manifest in the image
 *    delivery folder). Proof sections (before/after, reviews) must stay real.
 *  - hero-branded-van.jpg (real photo) is cropped below the cab window on purpose: the
 *    original shows a child and an adult through the glass. Never use the uncropped
 *    original on the site.
 *  - Swap an image by replacing the file in src/assets/images/ (same name) or by
 *    changing the import below. Keep alt text factual.
 */
import type { ImageMetadata } from "astro";
import type { IconName } from "../components/icons";
import { serviceCards, type ServiceCardData } from "./serviceCards";

import loadedBulky from "../assets/images/am-rubbish-clearance-loaded-vehicle-bulky-waste-01.jpg";
import whyChooseWorkers from "../assets/images/why-choose-workers.jpg";
import heroTeamVehicle from "../assets/images/hero-team-vehicle-ai.jpg";
import { pairs as galleryPairs } from "./gallery";

export interface HomeImage {
  src: ImageMetadata;
  alt: string;
  /**
   * Short name for the photograph, rendered as the <img> title attribute (the browser
   * tooltip). It never replaces `alt`, and AI images say "(illustration)" so a tooltip
   * cannot imply a real job.
   */
  title?: string;
  /**
   * CSS object-position on the hero photograph. Which half of it does anything depends on
   * the viewport: at desktop widths the band is close to the image aspect, so it crops
   * top-and-bottom and only the vertical value moves anything ("center 16%"). On a phone
   * the band is portrait against a landscape photograph, so roughly a third of the width
   * survives and only the horizontal value matters ("62% center"). Set the one that is
   * doing the work and screenshot both widths — the other is silently ignored.
   */
  position?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */
export const hero = {
  /** Keyword line above the headline. */
  eyebrow: "Waste removal service in Windsor, Berkshire",
  headline: "Rubbish Clearance Made Easy.",
  /** Lime tagline under the headline. */
  tagline: "Fast. Reliable. Responsible.",
  lead: "Professional, licensed rubbish clearance and waste removal for homes and businesses across Windsor, Berkshire and the surrounding areas. Free quotes, open seven days a week.",
  /**
   * Price anchor shown as the hero chip. The figure itself is never typed here — Hero.astro
   * reads it from pricing.ts, so the anchor can never drift from the published table below.
   */
  priceNote: "Loading, transport and licensed disposal included.",
  secondaryCta: { label: "Our Services", href: "/services" },
  /**
   * AI SUPPORTING image, put back on the client's instruction (23 Aug) after f4c2973 had
   * swapped in the real cropped van. The crop showed a door panel rather than a vehicle, and
   * this frame carries the composition the homepage needs: two operatives, a loaded truck, a
   * house behind. It stays atmosphere and never proof — no caption, and the title says
   * "(illustration)" so even a tooltip cannot imply a real job, place or customer.
   * hero-branded-van.jpg is untouched in src/assets/images and is still the ClosingCta photo.
   * PageHero renders the band decorative (aria-hidden, empty alt), so the alt and title below
   * never reach the page. They are here to describe the file for whoever swaps it next.
   */
  image: {
    src: heroTeamVehicle,
    alt: "Two clearance workers loading bagged household waste into an AM Rubbish Clearance tipper truck outside a house.",
    title: "Loading a clearance vehicle (illustration)",
    position: "62% center",
  } satisfies HomeImage,
};

/* ------------------------------------------------------------------ */
/* 2. Trust strip (green band under the hero)                           */
/* ------------------------------------------------------------------ */
export interface TrustItem {
  icon: IconName;
  title: string;
  /** Plain text, or a key the component resolves from business.ts. */
  body?: string;
  bodyKey?: "wasteCarrier" | "hours";
}

export const trustStrip: TrustItem[] = [
  { icon: "shield-check", title: "Licensed & Insured", bodyKey: "wasteCarrier" },
  { icon: "clock", title: "Open 7 Days a Week", bodyKey: "hours" },
  { icon: "leaf", title: "ULEZ-Compliant Fleet", body: "Euro 6 vehicles on every job" },
  { icon: "clipboard-check", title: "Free Quotations", body: "No-obligation quotes, no hidden costs" },
];

/* ------------------------------------------------------------------ */
/* 3. Services                                                         */
/* ------------------------------------------------------------------ */
/** Card shape — defined once in serviceCards.ts. */
export type ServiceCard = ServiceCardData;

export const servicesSection = {
  eyebrow: "Our Services",
  heading: "Complete Clearance Solutions",
  intro: "From single items to full property clearances, we handle it all. Our team does the heavy lifting, the loading and the responsible disposal, so you don't have to.",
  cta: { label: "View All Services", href: "/services" },
  cards: serviceCards,
};

/* ------------------------------------------------------------------ */
/* 3b. Published prices                                                */
/* ------------------------------------------------------------------ */
/**
 * The load table is the strongest citation asset on the site, so it appears on the homepage
 * as well as on every service and area page. Figures are NEVER typed here — PriceBand.astro
 * renders src/data/pricing.ts. Itemised extras stay on the service pages.
 */
export const pricingSection = {
  eyebrow: "Published prices",
  heading: "Priced by the Load, Published Up Front",
  intro:
    "Clearance is priced by how much of the van the job fills, not by the hour. Loading, transport and licensed disposal are included in every price.",
  cta: { label: "See the full price list", href: "/prices" },
  note: "These are the load prices for wait and load work. Itemised extras, the per-ton rates and every other service are on our price list — house, office and property clearances are quoted after a free survey.",
};

/* ------------------------------------------------------------------ */
/* 4. Before & after                                                   */
/* ------------------------------------------------------------------ */
export interface BeforeAfterPair {
  title: string;
  before: HomeImage;
  after: HomeImage;
}

export const beforeAfter = {
  eyebrow: "Before & After",
  heading: "See the Difference",
  intro:
    "Real photographs from our own clearances, not stock or AI imagery. Drag across a photograph to reveal the finished job, or use the arrows for more examples.",
  cta: { label: "Get a Free Quote", href: "/contact" },
  /**
   * Every pair is two frames of the SAME job, checked against each other before being
   * published. Source and the pairs deliberately held back: src/data/gallery.ts.
   *
   * Order matters now that the two frames are stacked behind a wipe rather than shown
   * side by side. A wipe only reads as one place changing if the two frames REGISTER --
   * if the wall, fence or worktop the seam crosses continues into the other photograph.
   * So the pairs where the camera held still lead, and the ones where it moved between
   * frames (the parking bay, the bathroom strip-out) sit further back in the run.
   */
  pairs: [
    galleryPairs.kitchen /* the window, worktop and units run straight through the seam */,
    galleryPairs.garage,
    galleryPairs.courtyardRefurb,
    galleryPairs.brickPile,
    galleryPairs.outbuildingWaste,
    galleryPairs.greenWaste,
    galleryPairs.soilTurf,
    galleryPairs.frontGardenPackaging,
    galleryPairs.parkingBay,
    galleryPairs.bathroomStripOut,
  ] satisfies BeforeAfterPair[],
};

/* ------------------------------------------------------------------ */
/* 5. Why choose us (dark band)                                        */
/* ------------------------------------------------------------------ */
export interface WhyPoint {
  icon: IconName;
  title: string;
  body: string;
}

export const whyChoose = {
  headingStart: "Why Choose",
  /** Rendered in lime on the dark band. */
  headingBrand: "AM Rubbish Clearance",
  headingEnd: "?",
  points: [
    {
      icon: "users",
      title: "Experienced Team",
      body: "Friendly, hard-working staff who load everything by hand and leave the space clear.",
    },
    {
      icon: "package",
      title: "All Types of Waste",
      body: "Furniture, appliances, garden waste, office fit-out and general non-hazardous rubbish.",
    },
    {
      icon: "building-2",
      title: "Domestic & Commercial",
      body: "Homes, flats, gardens, offices, shops and units, all handled by one licensed team.",
    },
    {
      icon: "map-pin",
      title: "Local & Reliable",
      body: "Based in Datchet and covering Windsor, Berkshire and around 30 miles in every direction.",
    },
  ] satisfies WhyPoint[],
  /** AI supporting image — no caption. */
  image: {
    src: whyChooseWorkers,
    alt: "Two clearance workers loading bulky household items directly into an AM Rubbish Clearance vehicle.",
    title: "Loading a clearance vehicle (illustration)",
  } satisfies HomeImage,
};

/* ------------------------------------------------------------------ */
/* 6. Reviews                                                          */
/* ------------------------------------------------------------------ */
export const reviewsSection = {
  eyebrow: "Google Reviews",
  heading: "What Our Customers Say",
  /** Link text to the Google listing (reviews.ts -> reviewsUrl). */
  linkLabel: "Read all our reviews on Google",
  /** Shown only if src/data/reviews.ts is ever emptied again. */
  placeholderTitle: "Verified customer reviews will be published here.",
  placeholderBody:
    "We only publish reviews written by our customers, quoted as given and with their source shown.",
};

/* ------------------------------------------------------------------ */
/* 7. Final CTA                                                        */
/* ------------------------------------------------------------------ */
export const finalCta = {
  heading: "Need Rubbish Cleared?",
  /** Lime second line. */
  subheading: "Get Your Free Quote Today",
  body: "Call us or send a few details about the job and we will come back with a free, no-obligation quote. Open seven days a week.",
  /** REAL photograph — a loaded vehicle, so the page closes on the work rather than the hero. */
  image: {
    src: loadedBulky,
    alt: "Clearance vehicle loaded with bulky household waste, bagged items and a bicycle frame.",
    title: "Vehicle loaded with bulky household waste",
  } satisfies HomeImage,
};
