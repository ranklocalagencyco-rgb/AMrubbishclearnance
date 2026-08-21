/**
 * Homepage content — the single place to edit copy, images and ordering for the
 * homepage sections. Components under src/components/home/ are presentation only.
 *
 * Section order (matches the approved Homepage.png mockup):
 *   Hero → Trust strip → Services → Before & after → Why choose → Reviews → Final CTA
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

import heroTeamVehicle from "../assets/images/hero-team-vehicle-ai.jpg";
import serviceHouse from "../assets/images/service-house-sofa.jpg";
import serviceGarden from "../assets/images/service-garden-clearance.jpg";
import serviceOffice from "../assets/images/service-office-clearance-ai.jpg";
import serviceCommercial from "../assets/images/service-commercial-clearance.jpg";
import serviceWaitLoad from "../assets/images/service-wait-and-load.jpg";
import serviceEndOfTenancy from "../assets/images/service-end-of-tenancy.jpg";
import serviceProperty from "../assets/images/service-property-clearance.jpg";
import serviceFlat from "../assets/images/service-house-clearance.jpg";
import beforeGarage from "../assets/images/before-garage-clearance.jpg";
import afterGarage from "../assets/images/after-garage-clearance.jpg";
import whyChooseWorkers from "../assets/images/why-choose-workers-ai.jpg";
import brandedVan from "../assets/images/hero-branded-van.jpg";

export interface HomeImage {
  src: ImageMetadata;
  alt: string;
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
  secondaryCta: { label: "Our Services", href: "/services" },
  /** AI supporting image — background only, no caption. */
  image: {
    src: heroTeamVehicle,
    alt: "Two clearance workers loading household items into an AM Rubbish Clearance vehicle outside a British home.",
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
export interface ServiceCard {
  /** Service slug — the card links to getService(slug).path. */
  slug: string;
  title: string;
  blurb: string;
  icon: IconName;
  image: HomeImage;
}

export const servicesSection = {
  eyebrow: "Our Services",
  heading: "Complete Clearance Solutions",
  intro: "From single items to full property clearances, we handle it all. Our team does the heavy lifting, the loading and the responsible disposal, so you don't have to.",
  cta: { label: "View All Services", href: "/services" },
  cards: [
    {
      slug: "house-clearance",
      title: "House Clearance",
      blurb: "Full or part house clearances, including sensitive probate and bereavement clearances handled at your pace.",
      icon: "house",
      image: {
        src: serviceHouse,
        alt: "Sofa and household furniture in a lounge ahead of a house clearance.",
      },
    },
    {
      slug: "garden-clearance",
      title: "Garden Clearance",
      blurb: "Green waste, old fencing, sheds, soil and general outdoor clutter cleared and taken away.",
      icon: "shovel",
      image: {
        src: serviceGarden,
        alt: "Cleared rear garden area beside a brick residential property.",
      },
    },
    {
      slug: "office-clearance",
      title: "Office Clearance",
      blurb: "Desks, chairs, storage and fit-out waste cleared from offices and workplaces, seven days a week.",
      icon: "briefcase",
      image: {
        src: serviceOffice,
        alt: "Clearance workers removing office furniture and boxed equipment from a UK office.",
      },
    },
    {
      slug: "commercial-clearance",
      title: "Commercial Clearance",
      blurb: "Retail, industrial and commercial waste clearance for businesses and premises of all sizes.",
      icon: "building-2",
      image: {
        src: serviceCommercial,
        alt: "Bulk bags of commercial waste collected for clearance.",
      },
    },
    {
      slug: "wait-and-load",
      title: "Wait & Load",
      blurb: "The skip-hire alternative: we arrive, you point, we load. No permit, no skip on the drive.",
      icon: "truck",
      image: {
        src: serviceWaitLoad,
        alt: "Clearance vehicle loaded with cardboard and bulky waste for removal.",
      },
    },
    {
      slug: "end-of-tenancy-clearance",
      title: "End of Tenancy Clearance",
      blurb: "For tenants, landlords and letting agents: properties cleared and ready for the next let.",
      icon: "key",
      image: {
        src: serviceEndOfTenancy,
        alt: "Empty, cleared room in a rental property after an end-of-tenancy clearance.",
      },
    },
    {
      slug: "property-clearance",
      title: "Property Clearance",
      blurb: "Whole properties, garages, outbuildings and probate clearances, cleared completely.",
      icon: "building",
      image: {
        src: serviceProperty,
        alt: "Room full of furniture and boxes before a property clearance.",
      },
    },
    {
      slug: "flat-clearance",
      title: "Flat Clearance",
      blurb: "Flats and apartments cleared with care, including upper floors, stairs and shared access.",
      icon: "door-open",
      image: {
        src: serviceFlat,
        alt: "Room filled with books and shelving before a flat clearance.",
      },
    },
  ] satisfies ServiceCard[],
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
  intro: "Real photographs from our own clearances, not stock imagery. More pairs will be added as customers agree to share them.",
  cta: { label: "Get a Free Quote", href: "/contact" },
  /**
   * Both photographs show the same white-painted brick outbuilding (matching pier,
   * roof joists and plinth). CONFIRM WITH CLIENT that they are from the same job
   * before launch — if not, remove the pair rather than relabel it.
   */
  pairs: [
    {
      title: "Garage clearance",
      before: {
        src: beforeGarage,
        alt: "Garage or outbuilding filled with stored items before a clearance.",
      },
      after: {
        src: afterGarage,
        alt: "The same garage or outbuilding cleared, with the floor and storage space visible.",
      },
    },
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
  } satisfies HomeImage,
};

/* ------------------------------------------------------------------ */
/* 6. Reviews                                                          */
/* ------------------------------------------------------------------ */
export const reviewsSection = {
  eyebrow: "Reviews",
  heading: "What Our Customers Say",
  /** Shown until src/data/reviews.ts has real entries. */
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
  /** Real photograph of the branded van (cropped — see image rules above). */
  image: {
    src: brandedVan,
    alt: "AM Rubbish Clearance branded van parked on a residential street.",
  } satisfies HomeImage,
};
