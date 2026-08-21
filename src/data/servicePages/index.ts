/**
 * Service page copy — one file per page, all conforming to ServicePageData.
 * Order matches the build order in the service page brief.
 */
import type { ServicePageData } from "./types";
import { houseClearance } from "./house-clearance";
import { gardenClearance } from "./garden-clearance";
import { officeClearance } from "./office-clearance";
import { commercialClearance } from "./commercial-clearance";
import { waitAndLoad } from "./wait-and-load";
import { endOfTenancyClearance } from "./end-of-tenancy-clearance";
import { propertyClearance } from "./property-clearance";
import { flatClearance } from "./flat-clearance";

export type { ServicePageData } from "./types";

export const servicePages: ServicePageData[] = [
  houseClearance,
  gardenClearance,
  officeClearance,
  commercialClearance,
  waitAndLoad,
  endOfTenancyClearance,
  propertyClearance,
  flatClearance,
];

export function getServicePage(slug: string): ServicePageData | undefined {
  return servicePages.find((p) => p.slug === slug);
}
