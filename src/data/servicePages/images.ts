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
/**
 * Lives inside a gallery pair folder because the 2026-08-23 batch supplied its matching
 * `after` frame, so the same file is now both this need-section image and
 * `pairs.frontGardenPackaging.before` in src/data/gallery.ts. One file, one download.
 */
import cardboardItems from "../../assets/images/gallery/general-rubbish-clearance/pair-19-front-garden-packaging-clearance-01/am-rubbish-clearance-front-garden-packaging-clearance-01-before.jpg";
import mattressBoxes from "../../assets/images/am-rubbish-clearance-mattress-boxes-house-clearance-01.jpg";
import garageStorage from "../../assets/images/am-rubbish-clearance-garage-storage-before-01.jpg";
import clearedExterior from "../../assets/images/am-rubbish-clearance-cleared-exterior-property-area-01.jpg";
import householdItems from "../../assets/images/am-rubbish-clearance-household-items-before-clearance-01.jpg";
import flatPackFurniture from "../../assets/images/am-rubbish-clearance-dismantled-flat-pack-furniture-01.jpg";

/**
 * Added 2026-08-23 from the client's photograph delivery. These ten were the ones NOT already
 * on the site (checked by perceptual hash against every asset in src/assets/images), imported
 * so that the same handful of pictures stop repeating across the area and service pages.
 *
 * Three of the delivery's remaining photographs were deliberately left out:
 *  - branded-clearance-van-01     — barred by the rule at the top of this file, and two faces
 *                                   are visible through the windscreen.
 *  - broken-concrete-rubble-01    — a customer's full address ("9 HELENA ROAD") is legible on
 *                                   two wheelie bins; rubble is already covered by the two
 *                                   photographs below.
 *  - cleared-side-property-area-01 — tyres, paint tins and a broom are still in shot, so it is
 *                                   not the cleared space its alt text claims, and a "Brent
 *                                   Council" bin sticker places it outside the service area.
 */
import baggedWasteSideAccess from "../../assets/images/am-rubbish-clearance-bagged-waste-side-access-01.jpg";
import bricksRenovation from "../../assets/images/am-rubbish-clearance-bricks-renovation-waste-01.jpg";
import clearedSidePassage from "../../assets/images/am-rubbish-clearance-cleared-side-passage-01.jpg";
import concreteMasonryRubble from "../../assets/images/am-rubbish-clearance-concrete-masonry-rubble-01.jpg";
import fullGarageBefore from "../../assets/images/am-rubbish-clearance-full-garage-before-clearance-01.jpg";
import mixedHouseholdPile from "../../assets/images/am-rubbish-clearance-mixed-household-waste-pile-01.jpg";
import loadedTipperMixed from "../../assets/images/am-rubbish-clearance-mixed-waste-load-01.jpg";
import rubbleSideAccess from "../../assets/images/am-rubbish-clearance-rubble-side-access-01.jpg";
import clearedGarage from "../../assets/images/am-rubbish-clearance-cleared-garage-after-clearance-01.jpg";
import timberGardenWaste from "../../assets/images/am-rubbish-clearance-timber-mixed-garden-waste-01.jpg";

/**
 * Added 2026-08-23 after the hero review. PageHero is a full-bleed band of roughly 2.3:1, so a
 * 3:4 photograph shows about a third of its height there. These are the frames that survive that
 * crop and still say "clearance" at a glance.
 *
 * Seven are gallery `before` frames. A before frame is dense by definition, which is exactly what
 * a hero needs — and the matching `after` frames stay in src/data/gallery.ts, so a picture is
 * never a hero on the same page that shows it as half of a pair. Alt text is copied verbatim from
 * the gallery entry so one photograph never carries two different descriptions.
 */
import bathroomStripOutBefore from "../../assets/images/gallery/builders-waste/pair-22-bathroom-strip-out-waste-clearance-01/am-rubbish-clearance-bathroom-strip-out-waste-clearance-01-before.jpg";
import residentialRefurbBefore from "../../assets/images/gallery/builders-waste/pair-09-residential-refurbishment-waste-clearance-01/am-rubbish-clearance-residential-refurbishment-waste-clearance-01-before.jpg";
import gardenMixedWasteBefore from "../../assets/images/gallery/garden-clearance/pair-12-garden-mixed-waste-clearance-01/am-rubbish-clearance-garden-mixed-waste-clearance-01-before.jpg";
import garageClearanceBefore from "../../assets/images/gallery/garage-clearance/pair-11-garage-clearance-01/am-rubbish-clearance-garage-clearance-01-before.jpg";
import kitchenClearanceBefore from "../../assets/images/gallery/house-clearance/pair-10-kitchen-house-clearance-01/am-rubbish-clearance-kitchen-house-clearance-01-before.jpg";
import gardenBuildersWasteBefore from "../../assets/images/gallery/builders-waste/pair-13-garden-builders-waste-clearance-01/am-rubbish-clearance-garden-builders-waste-clearance-01-before.jpg";
import rubbleBuildersWasteBefore from "../../assets/images/gallery/builders-waste/pair-14-rubble-builders-waste-clearance-01/am-rubbish-clearance-rubble-builders-waste-clearance-01-before.jpg";
/**
 * A real photograph that had been sitting in the repo on zero pages while the office page ran an
 * AI illustration. The filename is the client's, not a claim about where it was taken.
 */
import officeBulkBags from "../../assets/images/service-office-clearance.jpg";
/** Also the about-page ProofPanel image; landscape, so the hero band costs it nothing. */
import loadedVehicleFeature from "../../assets/images/feature-loaded-vehicle.jpg";

/* AI atmosphere images */
import officeWorkersAi from "../../assets/images/service-office-clearance-ai.jpg";
import loadingWorkersAi from "../../assets/images/why-choose-workers.jpg";
import houseWorkerAi from "../../assets/images/am-rubbish-clearance-house-clearance-worker-furniture-ai.jpg";
import gardenWorkersAi from "../../assets/images/am-rubbish-clearance-garden-clearance-workers-ai.jpg";
import tenancyWorkerAi from "../../assets/images/am-rubbish-clearance-end-of-tenancy-worker-chair-ai.jpg";

export const img = {
  /* real */
  houseSofa: {
    src: houseSofa,
    alt: "Sofa and household furniture in a lounge ahead of a house clearance.",
    title: "Lounge furniture before a house clearance",
    kind: "real",
  },
  booksRoom: {
    src: booksRoom,
    alt: "Room filled with books and shelving before a flat clearance.",
    title: "Books and shelving before a flat clearance",
    kind: "real",
  },
  bulkBags: {
    src: bulkBags,
    alt: "Bulk bags of commercial waste collected for clearance.",
    title: "Bulk bags of commercial waste",
    kind: "real",
  },
  loadedCardboardVehicle: {
    src: loadedCardboardVehicle,
    alt: "Clearance vehicle loaded with cardboard and bulky waste for removal.",
    title: "Vehicle loaded with cardboard and bulky waste",
    kind: "real",
  },
  clearedRoom: {
    src: clearedRoom,
    alt: "Empty, cleared room in a rental property after an end-of-tenancy clearance.",
    title: "Cleared rental room after an end-of-tenancy clearance",
    kind: "real",
  },
  clutteredRoom: {
    src: clutteredRoom,
    alt: "Room full of furniture and boxes before a property clearance.",
    title: "Furniture and boxes before a property clearance",
    kind: "real",
  },
  beforeGarage: {
    src: beforeGarage,
    /* Vertical: 68% drops the hero band off the whitewashed pier and onto the stored contents. */
    position: "center 68%",
    alt: "Garage or outbuilding filled with stored items before a clearance.",
    title: "Garage before clearance",
    kind: "real",
  },
  afterGarage: {
    src: afterGarage,
    alt: "The same garage or outbuilding cleared, with the floor and storage space visible.",
    title: "The same garage after clearance",
    kind: "real",
  },
  brandedVan: {
    src: brandedVan,
    /*
     * Vertical: the band is 2.3:1 and this photograph is 1.85:1, so it crops top-and-bottom only.
     * Centred, the visible strip is the wheel arch and half the lettering; 16% lifts it onto the
     * livery. The horizontal values the three hero call sites used to pass had no effect.
     */
    position: "center 16%",
    alt: "AM Rubbish Clearance branded van parked on a residential street.",
    title: "AM Rubbish Clearance branded van",
    kind: "real",
  },
  gardenRenovation: {
    src: gardenRenovation,
    alt: "Garden renovation area with rubble and materials gathered for clearance.",
    title: "Garden renovation waste before clearance",
    kind: "real",
  },
  gardenSoil: {
    src: gardenSoil,
    alt: "Large pile of soil in a residential garden.",
    title: "Soil pile in a residential garden",
    position: "center 60%",
    kind: "real",
  },
  loadedBulky: {
    src: loadedBulky,
    alt: "Clearance vehicle fully loaded with bulky household waste ready for removal.",
    title: "Vehicle loaded with bulky household waste",
    kind: "real",
  },
  parkingAccess: {
    src: parkingAccess,
    alt: "Marked parking and access area suitable for a clearance vehicle.",
    title: "Parking and access area for the clearance vehicle",
    position: "center 55%",
    kind: "real",
  },
  loadingBay: {
    src: loadingBay,
    alt: "Marked loading and parking area outside a commercial premises.",
    title: "Loading bay outside commercial premises",
    kind: "real",
  },
  cardboardItems: {
    src: cardboardItems,
    alt: "Cardboard and mixed household items collected outside a residential property for removal.",
    title: "Cardboard and packaging waste in a front garden",
    position: "center 55%",
    kind: "real",
  },
  mattressBoxes: {
    src: mattressBoxes,
    alt: "Mattress and boxed household items ready to be removed during a property clearance.",
    title: "Mattress and boxed items before removal",
    position: "center 45%",
    kind: "real",
  },
  garageStorage: {
    src: garageStorage,
    alt: "Garage storage area containing household belongings before clearance.",
    title: "Garage storage before clearance",
    position: "center 50%",
    kind: "real",
  },
  clearedExterior: {
    src: clearedExterior,
    alt: "Cleared exterior area beside a residential property after waste removal.",
    title: "Cleared exterior area after waste removal",
    position: "center 55%",
    kind: "real",
  },
  householdItems: {
    src: householdItems,
    alt: "Household items and bags gathered inside a property before removal.",
    title: "Household items and bags before removal",
    position: "center 50%",
    kind: "real",
  },
  /**
   * From the 2026-08-23 batch. The room is a period house, so it suits the house-clearance
   * pages; its matching "after" frame shows a different room, so it is NOT a before/after pair.
   */
  flatPackFurniture: {
    src: flatPackFurniture,
    alt: "Dismantled wardrobes and flat-pack furniture stacked in a bay-window room ready for removal.",
    title: "Dismantled flat-pack furniture ready for removal",
    position: "center 38%",
    kind: "real",
  },

  /**
   * The SAME photograph as `householdItems`. The client confirmed on 2026-08-23 that this room
   * is inside a flat, so the flat page is allowed to describe it as one. `householdItems` keeps
   * the neutral "a property" alt because it also appears on house-clearance and area pages,
   * where calling it a flat would not match the page. Use this key on /services/flat-clearance
   * only - the two entries share one asset, so nothing extra is downloaded.
   */
  flatInterior: {
    src: householdItems,
    alt: "Bagged items, sofa cushions and household clutter inside a flat before it is cleared.",
    title: "Household clutter inside a flat before clearance",
    position: "center 50%",
    kind: "real",
  },

  /* --------------------------------------------------------------------------------------
   * Added 2026-08-23. Alt text is the client's manifest wording except where it did not match
   * the photograph — each rewrite is noted on the entry. All are 3:4 portrait unless said
   * otherwise, so they carry a `position` for the 4:3 and 16:10 frames.
   * ------------------------------------------------------------------------------------ */
  baggedWasteSideAccess: {
    src: baggedWasteSideAccess,
    alt: "Bagged waste arranged along the side access of a residential property.",
    title: "Bagged waste along a side access",
    position: "center 55%",
    kind: "real",
  },
  bricksRenovation: {
    src: bricksRenovation,
    alt: "Bricks and renovation materials collected beside a residential property.",
    title: "Reclaimed bricks and renovation waste",
    position: "center 60%",
    kind: "real",
  },
  clearedSidePassage: {
    src: clearedSidePassage,
    alt: "Cleared paved side passage beside a brick residential property.",
    title: "Cleared side passage after a clearance",
    position: "center 25%",
    kind: "real",
  },
  /** 4:3 landscape — fits the need/context and hero frames without a crop. */
  concreteMasonryRubble: {
    src: concreteMasonryRubble,
    alt: "Concrete and masonry rubble gathered for a property clearance.",
    title: "Concrete and masonry rubble in a garden",
    position: "center 55%",
    kind: "real",
  },
  /** 4:3 landscape. */
  fullGarageBefore: {
    src: fullGarageBefore,
    alt: "Garage filled with bagged household waste and cardboard before clearance.",
    title: "Garage full of bagged waste before clearance",
    kind: "real",
  },
  mixedHouseholdPile: {
    src: mixedHouseholdPile,
    alt: "Mixed household and outdoor waste gathered for rubbish clearance.",
    title: "Mixed household waste before a clearance",
    position: "center 60%",
    kind: "real",
  },
  /**
   * Alt rewritten: the manifest called this "a clearance load" without saying what is in it or
   * where it is. The frame is the tipper body itself, loaded.
   */
  loadedTipperMixed: {
    src: loadedTipperMixed,
    alt: "Mixed furniture, mattresses and bagged waste loaded onto the tipper body during a clearance.",
    title: "Mixed waste loaded on the tipper",
    position: "center 45%",
    kind: "real",
  },
  /**
   * Alt rewritten: the manifest said "along a narrow side passage", but the rubble is piled on
   * bare ground against the house wall, with the bagged waste and timber stacked behind it.
   */
  rubbleSideAccess: {
    src: rubbleSideAccess,
    alt: "Broken bricks and concrete piled against a house wall, with bagged waste and timber behind.",
    title: "Rubble and broken brick in a garden",
    position: "center 60%",
    kind: "real",
  },
  /**
   * Filename and alt both rewritten. The manifest called this "side access with bagged waste";
   * the photograph is a swept, emptied garage. It is NOT paired with `fullGarageBefore` — the
   * two are different buildings, so they must never be shown as one job's before and after.
   */
  clearedGarage: {
    src: clearedGarage,
    alt: "Garage cleared and swept, with only ladders, boxes and timber left along the back wall.",
    title: "Cleared garage after a clearance",
    position: "center 40%",
    kind: "real",
  },
  /**
   * The same job as gallery pair 21 (outbuildingWaste), photographed from the other side. Use
   * it on pages that do not also show that pair, and never describe it as a separate clearance.
   */
  timberGardenWaste: {
    src: timberGardenWaste,
    alt: "Mixed timber and outdoor waste gathered for removal from a garden.",
    title: "Timber, plasterboard and bagged waste at an outbuilding",
    position: "center 55%",
    kind: "real",
  },

  /* ----------------------------------------------------------------------------------------
   * Hero photographs (2026-08-23 review). `position` values here are VERTICAL: in the 2.3:1
   * hero band a portrait or 16:9 source only ever crops top-and-bottom, so a horizontal value
   * such as "70% center" does nothing at all. Use "center NN%".
   * -------------------------------------------------------------------------------------- */
  bathroomStripOutBefore: {
    src: bathroomStripOutBefore,
    /* Vertical. 60% brings the cistern, basin and boxed strip-out into the band; centred it is all black sacks. */
    position: "center 60%",
    alt: "Old bath, basin, toilet, tiles and trade bags stacked in a garage doorway beside the tipper truck.",
    title: "Bathroom strip-out waste in a garage doorway",
    kind: "real",
  },
  residentialRefurbBefore: {
    src: residentialRefurbBefore,
    /* Vertical. 35% keeps the window and the room itself in shot, so it reads as a house being emptied. */
    position: "center 35%",
    alt: "Residential room filled with dismantled units, flooring and refurbishment waste before clearance.",
    title: "Dismantled units and flooring before a house clearance",
    kind: "real",
  },
  gardenMixedWasteBefore: {
    src: gardenMixedWasteBefore,
    /* Vertical. 40% holds the pallets and the fence line without the sun flare at the top of the frame. */
    position: "center 40%",
    alt: "Garden corner filled with pallets, bags and mixed bulky waste before clearance.",
    title: "Pallets and mixed bulky waste in a garden corner",
    kind: "real",
  },
  garageClearanceBefore: {
    src: garageClearanceBefore,
    /* Vertical. 25% holds the shelving and the bicycle, which is what makes it read as a packed garage. */
    position: "center 25%",
    alt: "Small brick garage packed with a bicycle, tyres, old electronics and stored items before clearance.",
    title: "Packed brick garage before a clearance",
    kind: "real",
  },
  kitchenClearanceBefore: {
    src: kitchenClearanceBefore,
    /* Vertical. 30% keeps the window and wall units in shot, so the room is legible as a kitchen. */
    position: "center 30%",
    alt: "Cluttered kitchen with household items and loose waste before clearance.",
    title: "Cluttered kitchen before a house clearance",
    kind: "real",
  },
  gardenBuildersWasteBefore: {
    src: gardenBuildersWasteBefore,
    /* Vertical. 25% shows the garden behind the pile, not just a wall of broken concrete. */
    position: "center 25%",
    alt: "Broken concrete, bagged builders waste and a wheelbarrow gathered in a garden before clearance.",
    title: "Broken concrete and bagged builders waste in a garden",
    kind: "real",
  },
  rubbleBuildersWasteBefore: {
    src: rubbleBuildersWasteBefore,
    /* Vertical. 30% frames the whole heap and keeps a bystander's arm out of the top-left corner. */
    position: "center 30%",
    alt: "Heap of filled aggregate sacks of rubble on excavated ground beside a house, ready for collection.",
    title: "Filled rubble sacks ready for collection",
    kind: "real",
  },
  officeBulkBags: {
    src: officeBulkBags,
    /* Vertical. 20% keeps the commercial frontage above the bags, so the setting reads as a workplace. */
    position: "center 20%",
    alt: "Yellow builders bags and bulk sacks filled with metal ducting and strip-out waste in a commercial yard.",
    title: "Bagged strip-out waste in a commercial yard",
    kind: "real",
  },
  loadedVehicleFeature: {
    src: loadedVehicleFeature,
    alt: "Clearance vehicle loaded with household items, packaging and bagged waste ready for disposal.",
    title: "Clearance vehicle loaded and ready for disposal",
    kind: "real",
  },

  /* ai — atmosphere only */
  officeWorkersAi: {
    src: officeWorkersAi,
    alt: "Clearance workers removing office furniture and boxed equipment from a UK office.",
    title: "Office clearance (illustration)",
    kind: "ai",
  },
  loadingWorkersAi: {
    src: loadingWorkersAi,
    alt: "Two clearance workers loading bulky household items directly into an AM Rubbish Clearance vehicle.",
    title: "Loading a clearance vehicle (illustration)",
    kind: "ai",
  },
  houseWorkerAi: {
    src: houseWorkerAi,
    alt: "Clearance worker carrying a wooden chest of drawers through a British home during a house clearance.",
    title: "House clearance (illustration)",
    kind: "ai",
  },
  gardenWorkersAi: {
    src: gardenWorkersAi,
    alt: "Two clearance workers removing timber, garden waste and bagged debris from a mature British garden.",
    title: "Garden clearance (illustration)",
    kind: "ai",
  },
  tenancyWorkerAi: {
    src: tenancyWorkerAi,
    alt: "Clearance worker carrying an armchair from a mostly cleared British rental property.",
    title: "End-of-tenancy clearance (illustration)",
    kind: "ai",
  },
} satisfies Record<string, ServiceImage>;

/** The only REAL before/after pair currently available — client confirmed same job 2026-08-21. */
export const garagePair = {
  title: "Garage clearance",
  before: img.beforeGarage,
  after: img.afterGarage,
};
