/**
 * Services hub (/services) — editorial card copy and page meta.
 *
 * Each card: image, outcome sentence (what the customer ends up with, not a feature list) and
 * a specific anchor. Paths and titles are resolved from services.ts at render time so the hub
 * can never link to a slug that does not exist.
 */
import { fromPriceText } from "../pricing";
import { img } from "./images";
import type { ServiceImage } from "./types";

export interface HubCard {
  slug: string;
  /** One-sentence outcome, written for the customer. */
  outcome: string;
  /** Specific link text (never "Learn more"). */
  anchor: string;
  image: ServiceImage;
}

export const hubMeta = {
  title: "Our Clearance Services | Rubbish Removal Windsor",
  description: `Eight clearance services for homes and businesses in Windsor and Berkshire from ${fromPriceText} a load: house, garden, office, commercial, wait and load, tenancy and flat.`,
  heading: "Our Clearance Services",
  intro:
    "Whatever needs clearing, one licensed local team handles the loading, the transport and the legal disposal. Pick the service closest to your job, or send photos and we will tell you which one fits.",
};

export const hubCards: HubCard[] = [
  {
    slug: "house-clearance",
    outcome: "A whole home or a few rooms emptied by people who understand that some clearances are hard days.",
    anchor: "House clearance, including probate",
    image: img.houseSofa,
  },
  {
    slug: "garden-clearance",
    outcome: "Green waste, old sheds, fencing, soil and rubble gone in one visit, with nothing left on the lawn.",
    anchor: "Garden clearance and green waste removal",
    image: img.gardenRenovation,
  },
  {
    slug: "office-clearance",
    outcome: "Desks, chairs, IT and filing removed on your timetable, with the paperwork your landlord will ask for.",
    anchor: "Office clearance with waste transfer notes",
    image: img.officeWorkersAi,
  },
  {
    slug: "commercial-clearance",
    outcome: "Shops, warehouses and units cleared to a deadline, priced per load and agreed before we start.",
    anchor: "Commercial clearance for trade and retail",
    image: img.bulkBags,
  },
  {
    slug: "wait-and-load",
    outcome: "We arrive, we load, we leave. No skip permit, no skip on the drive, no lifting for you.",
    anchor: "Wait and load, the skip-hire alternative",
    image: img.loadedBulky,
  },
  {
    slug: "end-of-tenancy-clearance",
    outcome: "Left-behind furniture and belongings cleared between tenants so the property can be let again quickly.",
    anchor: "End of tenancy clearance for landlords and agents",
    image: img.clearedRoom,
  },
  {
    slug: "property-clearance",
    outcome: "An entire property emptied, from loft to garage, for executors, solicitors and agents who need it done properly.",
    anchor: "Whole-property clearance",
    image: img.clutteredRoom,
  },
  {
    slug: "flat-clearance",
    outcome: "Flats and maisonettes cleared with the stairs, lifts, parking and building management handled for you.",
    anchor: "Flat clearance, stairs and lifts included",
    image: img.booksRoom,
  },
];
