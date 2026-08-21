/**
 * Image registry for the service pages.
 *
 * REAL photographs come from the client's manifest
 * (amrubbishclearanceimagemanifestwithbusinessmetadata.csv) and keep their manifest alt text.
 * AI images (`*-ai.jpg`) are atmosphere only: they are never shown in the before/after
 * section and never captioned as a real job or location.
 *
 * Never import the uncropped van photograph or `branded-clearance-van-01` — only the cropped
 * hero-branded-van.jpg is cleared for use.
 */
import type { ServiceImage } from "./types";

/* Real photographs — existing assets already used on the homepage */
import houseSofa from "../../assets/images/service-house-sofa.jpg";
import booksRoom from "../../assets/images/service-house-clearance.jpg";
import bulkBags from "../../assets/images/service-commercial-clearance.jpg";
import loadedCardboardVehicle from "../../assets/images/service-wait-and-load.jpg";
import clearedRoom from "../../assets/images/service-end-of-tenancy.jpg";
import clutteredRoom from "../../assets/images/service-property-clearance.jpg";
import beforeGarage from "../../assets/images/before-garage-clearance.jpg";
import afterGarage from "../../assets/images/after-garage-clearance.jpg";
import brandedVan from "../../assets/images/hero-branded-van.jpg";

/* Real photographs — manifest files added for the service pages */
import gardenRenovation from "../../assets/images/am-rubbish-clearance-garden-renovation-clearance-area-01.jpg";
import gardenSoil from "../../assets/images/am-rubbish-clearance-garden-soil-pile-01.jpg";
import loadedBulky from "../../assets/images/am-rubbish-clearance-loaded-vehicle-bulky-waste-01.jpg";
import parkingAccess from "../../assets/images/am-rubbish-clearance-parking-access-area-01.jpg";
import loadingBay from "../../assets/images/am-rubbish-clearance-commercial-loading-bay-01.jpg";
import cardboardItems from "../../assets/images/am-rubbish-clearance-cardboard-household-items-01.jpg";
import mattressBoxes from "../../assets/images/am-rubbish-clearance-mattress-boxes-house-clearance-01.jpg";
import garageStorage from "../../assets/images/am-rubbish-clearance-garage-storage-before-01.jpg";
import clearedExterior from "../../assets/images/am-rubbish-clearance-cleared-exterior-property-area-01.jpg";
import householdItems from "../../assets/images/am-rubbish-clearance-household-items-before-clearance-01.jpg";

/* AI atmosphere images */
import officeWorkersAi from "../../assets/images/service-office-clearance-ai.jpg";
import loadingWorkersAi from "../../assets/images/why-choose-workers-ai.jpg";
import houseWorkerAi from "../../assets/images/am-rubbish-clearance-house-clearance-worker-furniture-ai.jpg";
import gardenWorkersAi from "../../assets/images/am-rubbish-clearance-garden-clearance-workers-ai.jpg";
import tenancyWorkerAi from "../../assets/images/am-rubbish-clearance-end-of-tenancy-worker-chair-ai.jpg";

export const img = {
  /* real */
  houseSofa: {
    src: houseSofa,
    alt: "Sofa and household furniture in a lounge ahead of a house clearance.",
    kind: "real",
  },
  booksRoom: {
    src: booksRoom,
    alt: "Room filled with books and shelving before a flat clearance.",
    kind: "real",
  },
  bulkBags: {
    src: bulkBags,
    alt: "Bulk bags of commercial waste collected for clearance.",
    kind: "real",
  },
  loadedCardboardVehicle: {
    src: loadedCardboardVehicle,
    alt: "Clearance vehicle loaded with cardboard and bulky waste for removal.",
    kind: "real",
  },
  clearedRoom: {
    src: clearedRoom,
    alt: "Empty, cleared room in a rental property after an end-of-tenancy clearance.",
    kind: "real",
  },
  clutteredRoom: {
    src: clutteredRoom,
    alt: "Room full of furniture and boxes before a property clearance.",
    kind: "real",
  },
  beforeGarage: {
    src: beforeGarage,
    alt: "Garage or outbuilding filled with stored items before a clearance.",
    kind: "real",
  },
  afterGarage: {
    src: afterGarage,
    alt: "The same garage or outbuilding cleared, with the floor and storage space visible.",
    kind: "real",
  },
  brandedVan: {
    src: brandedVan,
    alt: "AM Rubbish Clearance branded van parked on a residential street.",
    position: "60% center",
    kind: "real",
  },
  gardenRenovation: {
    src: gardenRenovation,
    alt: "Garden renovation area with rubble and materials gathered for clearance.",
    kind: "real",
  },
  gardenSoil: {
    src: gardenSoil,
    alt: "Large pile of soil in a residential garden.",
    position: "center 60%",
    kind: "real",
  },
  loadedBulky: {
    src: loadedBulky,
    alt: "Clearance vehicle fully loaded with bulky household waste ready for removal.",
    kind: "real",
  },
  parkingAccess: {
    src: parkingAccess,
    alt: "Marked parking and access area suitable for a clearance vehicle.",
    position: "center 55%",
    kind: "real",
  },
  loadingBay: {
    src: loadingBay,
    alt: "Marked loading and parking area outside a commercial premises.",
    kind: "real",
  },
  cardboardItems: {
    src: cardboardItems,
    alt: "Cardboard and mixed household items collected outside a residential property for removal.",
    position: "center 55%",
    kind: "real",
  },
  mattressBoxes: {
    src: mattressBoxes,
    alt: "Mattress and boxed household items ready to be removed during a property clearance.",
    position: "center 45%",
    kind: "real",
  },
  garageStorage: {
    src: garageStorage,
    alt: "Garage storage area containing household belongings before clearance.",
    position: "center 50%",
    kind: "real",
  },
  clearedExterior: {
    src: clearedExterior,
    alt: "Cleared exterior area beside a residential property after waste removal.",
    position: "center 55%",
    kind: "real",
  },
  householdItems: {
    src: householdItems,
    alt: "Household items and bags gathered inside a property before removal.",
    position: "center 50%",
    kind: "real",
  },

  /* ai — atmosphere only */
  officeWorkersAi: {
    src: officeWorkersAi,
    alt: "Clearance workers removing office furniture and boxed equipment from a UK office.",
    kind: "ai",
  },
  loadingWorkersAi: {
    src: loadingWorkersAi,
    alt: "Two clearance workers loading bulky household items directly into an AM Rubbish Clearance vehicle.",
    kind: "ai",
  },
  houseWorkerAi: {
    src: houseWorkerAi,
    alt: "Clearance worker carrying a wooden chest of drawers through a British home during a house clearance.",
    kind: "ai",
  },
  gardenWorkersAi: {
    src: gardenWorkersAi,
    alt: "Two clearance workers removing timber, garden waste and bagged debris from a mature British garden.",
    kind: "ai",
  },
  tenancyWorkerAi: {
    src: tenancyWorkerAi,
    alt: "Clearance worker carrying an armchair from a mostly cleared British rental property.",
    kind: "ai",
  },
} satisfies Record<string, ServiceImage>;

/** The only REAL before/after pair currently available — client confirmed same job 2026-08-21. */
export const garagePair = {
  title: "Garage clearance",
  before: img.beforeGarage,
  after: img.afterGarage,
};
