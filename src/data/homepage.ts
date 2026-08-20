/**
 * Homepage content — the single place to edit copy, images and ordering for the
 * homepage sections. Components under src/components/home/ are presentation only.
 *
 * CONTENT RULES (from the brief):
 *  - Only verified business facts are used: licensed waste carrier (CBDU435706), fully
 *    insured, domestic + commercial, free quotes, open 7 days, ULEZ / Euro 6 vehicles,
 *    ~30-mile coverage from Windsor, sensitive bereavement clearances.
 *  - No invented reviews, statistics, awards, guarantees or same-day promises.
 *  - NAP (phone, address, hours) is never typed here — components read it from business.ts.
 *
 * IMAGE RULES:
 *  - The hero uses an AI-generated SUPPORTING image (hero-team-vehicle-ai.jpg, from the
 *    client-approved AI library). It is atmosphere, not proof: it carries no caption and
 *    must never be described as a real job, location or customer.
 *  - Every other image below is a genuine client photograph (see the manifest in the
 *    image delivery folder). Proof sections (feature image, before/after) must stay real.
 *  - hero-branded-van.jpg (real photo) is kept for reuse; it is cropped below the cab
 *    window on purpose: the original shows a child and an adult through the glass.
 *    Never use the uncropped original on the site.
 *  - Swap an image by replacing the file in src/assets/images/ (same name) or by changing
 *    the import below. Keep alt text factual.
 */
import type { ImageMetadata } from "astro";
import { getService } from "./services";
import { areas, type Area, type County } from "./areas";

import heroTeamVehicle from "../assets/images/hero-team-vehicle-ai.jpg";
import serviceHouse from "../assets/images/service-house-clearance.jpg";
import serviceGarden from "../assets/images/service-garden-clearance.jpg";
import serviceOffice from "../assets/images/service-office-clearance.jpg";
import serviceWaitLoad from "../assets/images/service-wait-and-load.jpg";
import featureLoadedVehicle from "../assets/images/feature-loaded-vehicle.jpg";
import beforeGarage from "../assets/images/before-garage-clearance.jpg";
import afterGarage from "../assets/images/after-garage-clearance.jpg";

export interface HomeImage {
  src: ImageMetadata;
  alt: string;
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */
export const hero = {
  /** Keyword line — rendered inside the <h1> as a small first line. */
  kicker: "Waste removal service in Windsor, Berkshire",
  /** Each entry is one masked line of the headline. */
  headline: ["Clear space.", "Less stress."],
  lead: "Licensed, fully insured rubbish clearance for homes and businesses across Windsor, Berkshire and the surrounding area. We do the lifting, the loading and the responsible disposal — you get the space back.",
  image: {
    src: heroTeamVehicle,
    alt: "Two clearance workers loading household items into an AM Rubbish Clearance vehicle outside a British home.",
  } satisfies HomeImage,
  /** Optional label shown bottom-left of the image. Leave empty for AI supporting imagery. */
  imageCaption: "",
  /** Trust markers under the CTAs. `detail` values that are NAP come from business.ts in the component. */
  trust: [
    { label: "Licensed waste carrier", detailKey: "wasteCarrierRegistration" },
    { label: "Fully insured", detail: "Domestic & commercial" },
    { label: "Open seven days", detailKey: "hours" },
  ] as const,
};

/* ------------------------------------------------------------------ */
/* 2. Brand statement                                                  */
/* ------------------------------------------------------------------ */
export const brandStatement = {
  eyebrow: "No skip. No permit. No hassle.",
  lines: ["Rubbish gone.", "Property clear.", "Job done properly."],
  body: "No skip sitting on the drive, no permit to arrange and no week of waiting. A licensed team turns up, loads everything by hand and leaves the space clear — whether that is a single room or an entire property.",
  meta: ["Licensed waste carrier", "Fully insured", "Windsor and around 30 miles"],
};

/* ------------------------------------------------------------------ */
/* 3. Services showcase                                                */
/* ------------------------------------------------------------------ */
export interface ShowcaseService {
  slug: string;
  /** Display title (may differ from the service page title). */
  title: string;
  blurb: string;
  image: HomeImage;
  /** Landscape panels crop the portrait photo; used to vary the rhythm. */
  aspect: "portrait" | "landscape";
  /** Optional related service link shown under the main link. */
  also?: { label: string; slug: string };
}

export const servicesShowcase = {
  eyebrow: "What we clear",
  heading: "Every kind of clearance, handled properly.",
  intro: "From a single room to a full house, office or site. These are the jobs we are asked for most — and there is a page for each of the others too.",
  items: [
    {
      slug: "house-clearance",
      title: "House Clearance",
      blurb: "Full and part house clearances for homeowners, families and executors — including sensitive probate and bereavement clearances, handled at your pace. Furniture, appliances, contents and everything in between.",
      image: {
        src: serviceHouse,
        alt: "Room filled with books and shelving before a household clearance.",
      },
      aspect: "portrait",
    },
    {
      slug: "garden-clearance",
      title: "Garden Clearance",
      blurb: "Green waste, old fencing and timber, broken sheds and the debris left behind by garden projects. Cleared from wherever it sits and taken away, with the garden left usable again.",
      image: {
        src: serviceGarden,
        alt: "Cleared rear garden area beside a brick residential property.",
      },
      aspect: "landscape",
    },
    {
      slug: "office-clearance",
      title: "Office & Commercial Clearance",
      blurb: "Desks, chairs, storage and fit-out waste cleared from offices, shops and commercial units — seven days a week, from 6am, so the work fits around the business.",
      image: {
        src: serviceOffice,
        alt: "Bagged and mixed waste collected outside a commercial property for clearance.",
      },
      aspect: "landscape",
      also: { label: "Commercial clearance", slug: "commercial-clearance" },
    },
    {
      slug: "wait-and-load",
      title: "Wait & Load",
      blurb: "The skip-hire alternative. We arrive, you point, we load — no permit to apply for, no skip blocking the drive, and nothing left on the road when we go.",
      image: {
        src: serviceWaitLoad,
        alt: "Clearance vehicle loaded with cardboard and bulky waste for removal.",
      },
      aspect: "portrait",
    },
  ] satisfies ShowcaseService[],
  /** The remaining services, listed as text links under the showcase. */
  more: ["end-of-tenancy-clearance", "property-clearance", "flat-clearance", "commercial-clearance"]
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s)),
};

/* ------------------------------------------------------------------ */
/* 4. Trust / credibility                                              */
/* ------------------------------------------------------------------ */
export interface ProofPoint {
  title: string;
  /** Plain text, or a key that the component resolves from business.ts. */
  body?: string;
  bodyKey?: "wasteCarrier" | "hours" | "companyNumber";
}

export const trust = {
  eyebrow: "Why AM Rubbish Clearance",
  heading: "Built on doing it properly.",
  body: "Clearance work means letting people into your home or premises. We keep that simple: a registered company, the right licence, the right insurance and a clear price before we start.",
  link: { label: "About the company", href: "/about" },
  points: [
    { title: "Licensed waste carrier", bodyKey: "wasteCarrier" },
    { title: "Fully insured", body: "Insured for clearance work in homes and on commercial premises." },
    { title: "Domestic and commercial", body: "Houses, flats, gardens, offices, shops and units — one team for all of it." },
    { title: "Open seven days", bodyKey: "hours" },
    { title: "Free quotations", body: "A clear, no-obligation quote before any work starts." },
    { title: "Responsible disposal", body: "Waste goes through licensed facilities, recycled or reused wherever possible." },
    { title: "ULEZ-compliant vehicles", body: "Euro 6, ULEZ-compliant vehicles on every job." },
    { title: "Registered limited company", bodyKey: "companyNumber" },
  ] satisfies ProofPoint[],
};

/* ------------------------------------------------------------------ */
/* 5. Feature image                                                    */
/* ------------------------------------------------------------------ */
export const feature = {
  eyebrow: "On site",
  heading: "Loaded by hand. Gone in one visit.",
  caption: "A full load from one of our own clearances.",
  image: {
    src: featureLoadedVehicle,
    alt: "Clearance vehicle fully loaded with bulky household waste ready for removal.",
  } satisfies HomeImage,
};

/* ------------------------------------------------------------------ */
/* 6. Before & after                                                   */
/* ------------------------------------------------------------------ */
export interface BeforeAfterPair {
  title: string;
  caption: string;
  before: HomeImage;
  after: HomeImage;
}

export const beforeAfter = {
  eyebrow: "See the difference",
  heading: "From packed to clear.",
  intro: "Real photographs from our own clearances — not stock imagery. More pairs will be added as customers agree to share them.",
  /**
   * Both photographs show the same white-painted brick outbuilding (matching pier,
   * roof joists and plinth). CONFIRM WITH CLIENT that they are from the same job
   * before launch — if not, remove the pair rather than relabel it.
   */
  pairs: [
    {
      title: "Garage clearance",
      caption: "A packed outbuilding emptied and cleared, ready to use again.",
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
/* 7. How it works                                                     */
/* ------------------------------------------------------------------ */
export const process = {
  eyebrow: "How it works",
  heading: "Four steps. No skip, no permit, no fuss.",
  steps: [
    {
      title: "Tell us about the job",
      body: "Call or send a few details and photos — what needs clearing, where it is and when suits you.",
    },
    {
      title: "Receive your quote",
      body: "A free, no-obligation quote based on what you have told us, before any work starts.",
    },
    {
      title: "We arrive and clear it",
      body: "Our team arrives as arranged, loads everything by hand and leaves the space clear.",
    },
    {
      title: "Waste is responsibly handled",
      body: "Everything goes through licensed facilities, recycled or reused wherever possible.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 8. Customer types                                                   */
/* ------------------------------------------------------------------ */
export interface CustomerType {
  title: string;
  body: string;
  /** Service slug the row links to. */
  slug: string;
}

export const customers = {
  eyebrow: "Who we help",
  heading: "One team for every kind of clearance job.",
  items: [
    {
      title: "Homeowners",
      body: "Decluttering, downsizing, garage and loft clear-outs, renovation waste.",
      slug: "house-clearance",
    },
    {
      title: "Landlords & letting agents",
      body: "End-of-tenancy clearances that get a property ready to let again.",
      slug: "end-of-tenancy-clearance",
    },
    {
      title: "Executors & families",
      body: "Probate and bereavement clearances, handled with care and at your pace.",
      slug: "property-clearance",
    },
    {
      title: "Builders & trades",
      body: "Rubble, off-cuts and site waste loaded while you wait.",
      slug: "wait-and-load",
    },
    {
      title: "Office managers",
      body: "Desks, chairs and fit-out waste cleared around the working day.",
      slug: "office-clearance",
    },
    {
      title: "Local businesses",
      body: "Shops, units and commercial premises cleared seven days a week.",
      slug: "commercial-clearance",
    },
  ] satisfies CustomerType[],
};

/* ------------------------------------------------------------------ */
/* 9. Areas                                                            */
/* ------------------------------------------------------------------ */
export const areasSection = {
  eyebrow: "Areas we cover",
  heading: "Windsor, Berkshire and around 30 miles in every direction.",
  intro: "Based in Datchet, minutes from Windsor, we cover towns and villages across Berkshire, Buckinghamshire and Surrey. Every area below has its own page with local detail.",
  link: { label: "View all areas", href: "/service-areas" },
};

const countyOrder: County[] = ["Berkshire", "Buckinghamshire", "Surrey"];

/** Areas grouped by county in a fixed order, alphabetical within each county. */
export const areasByCounty: { county: County; areas: Area[] }[] = countyOrder.map((county) => ({
  county,
  areas: areas.filter((a) => a.county === county).sort((a, b) => a.name.localeCompare(b.name)),
}));

/* ------------------------------------------------------------------ */
/* 10. Final CTA                                                       */
/* ------------------------------------------------------------------ */
export const finalCta = {
  heading: "Ready to get it cleared?",
  body: "Tell us what needs to go and where it is, and we will come back with a free, no-obligation quote. If you would rather talk it through, call us — we are open seven days a week.",
  points: ["Free quotes", "Open seven days", "Licensed and insured"],
};
