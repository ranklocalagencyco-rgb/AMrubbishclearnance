/**
 * Service cards — the ONE source for how a service is presented as a card anywhere on the
 * site (homepage grid, services hub, related-services rows, future area pages).
 *
 * Each card: slug (resolved to a path via services.ts at render time), short title, one-line
 * blurb, Lucide icon name and a photograph. Render with src/components/ServiceCard.astro.
 *
 * IMAGE RULES: real client photographs preferred; *-ai.jpg files are atmosphere only and are
 * never captioned as a real job, location or customer. Keep alt text factual.
 */
import type { ImageMetadata } from "astro";
import type { IconName } from "../components/icons";

import serviceHouse from "../assets/images/service-house-sofa.jpg";
import serviceGarden from "../assets/images/service-garden-clearance.jpg";
import serviceOffice from "../assets/images/service-office-clearance-ai.jpg";
import serviceCommercial from "../assets/images/service-commercial-clearance.jpg";
import serviceWaitLoad from "../assets/images/service-wait-and-load.jpg";
import serviceEndOfTenancy from "../assets/images/service-end-of-tenancy.jpg";
import serviceProperty from "../assets/images/service-property-clearance.jpg";
import serviceFlat from "../assets/images/service-house-clearance.jpg";

export interface ServiceCardData {
  /** Service slug — the card links to getService(slug).path. */
  slug: string;
  title: string;
  blurb: string;
  icon: IconName;
  image: { src: ImageMetadata; alt: string; title?: string; position?: string };
}

export const serviceCards: ServiceCardData[] = [
  {
    slug: "house-clearance",
    title: "House Clearance",
    blurb: "Full or part house clearances, including sensitive probate and bereavement clearances handled at your pace.",
    icon: "house",
    image: {
      src: serviceHouse,
      alt: "Sofa and household furniture in a lounge ahead of a house clearance.",
      title: "Lounge furniture before a house clearance",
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
      title: "Cleared rear garden after a garden clearance",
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
      title: "Office clearance (illustration)",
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
      title: "Bulk bags of commercial waste",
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
      title: "Vehicle loaded with cardboard and bulky waste",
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
      title: "Cleared rental room after an end-of-tenancy clearance",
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
      title: "Furniture and boxes before a property clearance",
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
      title: "Books and shelving before a flat clearance",
    },
  },
];

/** Card data for a slug; throws so a typo can never ship as a missing card. */
export function getServiceCard(slug: string): ServiceCardData {
  const card = serviceCards.find((c) => c.slug === slug);
  if (!card) throw new Error(`serviceCards: no card defined for slug "${slug}"`);
  return card;
}
