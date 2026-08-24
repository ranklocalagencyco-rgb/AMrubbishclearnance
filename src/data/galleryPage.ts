/**
 * /gallery — every usable photograph we hold, on one page.
 *
 * The site already shows photographs, but each page shows the two or three that suit it, and
 * the homepage carousel runs ten of the before-and-after pairs. Roughly a third of the library
 * had never appeared anywhere. This page is the whole set.
 *
 * TWO SECTIONS, AND THE SPLIT IS THE POINT:
 *
 *  1. `comparePairs` — frames that are genuinely the same place before and after, shown in the
 *     draggable BeforeAfterCompare. A pair only belongs here if the camera stays put and the
 *     "after" actually reads as finished.
 *  2. `workingGroups` — everything else, in PhotoGrid, which makes NO before/after claim.
 *     Single frames, loads on the van, and honest mid-job shots whose captions say they are
 *     mid-job. A curtain wipe would turn "we were half way through" into "this is the result",
 *     which is the one thing a clearance gallery must not do.
 *
 * HELD BACK, and NOT on this page. See the same list in gallery.ts:
 *  - pair-03 (commercial refurbishment), both frames: a neighbouring salon's signage and its
 *    full service list are legible. Publishing it on our marketing needs that business's
 *    written consent, or the signage blurred.
 *  - pair-16 AFTER: the recycling bin reads "Waltham Forest" — a London borough well outside
 *    the service area. The BEFORE frame carries no branding and is included below, captioned
 *    without a location.
 *  - The five AI images in servicePages/images.ts. CLAUDE.md: atmosphere only, never captioned
 *    or described as a real job. A gallery of our work would do exactly that. The GalleryPhoto
 *    type refuses them at compile time, so this is enforced rather than remembered.
 *  - The three delivery photos never registered in images.ts at all: the uncropped branded van
 *    (two faces through the windscreen), the rubble shot with a customer's full house number on
 *    the bins, and the "cleared" side area that is not actually cleared.
 *
 * NO DUPLICATES. A frame appears once on this page. Where an images.ts key points at the same
 * file as a comparator frame (cardboardItems, bathroomStripOutBefore, residentialRefurbBefore,
 * gardenMixedWasteBefore, garageClearanceBefore, kitchenClearanceBefore) the comparator wins and
 * the key is left out of the grid. `flatInterior` is the same asset as `householdItems`, so only
 * one of them is here.
 *
 * Captions are visible text, so they carry the same rules as any other copy: no invented job
 * details, no customer, no place, no load counts.
 */
import type { BeforeAfterPair, GalleryPhoto } from "./servicePages/types";
import { img, garagePair } from "./servicePages/images";
import { pairs } from "./gallery";
import { business } from "./business";

// Frames held out of the comparator set in gallery.ts, used here as single photographs.
import p01Before from "../assets/images/gallery/garden-clearance/pair-01-burnt-garden-debris-clearance-01/am-rubbish-clearance-burnt-garden-debris-clearance-01-before.jpg";
import p01After from "../assets/images/gallery/garden-clearance/pair-01-burnt-garden-debris-clearance-01/am-rubbish-clearance-burnt-garden-debris-clearance-01-after.jpg";
import p05Before from "../assets/images/gallery/garden-clearance/pair-05-burnt-garden-debris-clearance-02/am-rubbish-clearance-burnt-garden-debris-clearance-02-before.jpg";
import p05After from "../assets/images/gallery/garden-clearance/pair-05-burnt-garden-debris-clearance-02/am-rubbish-clearance-burnt-garden-debris-clearance-02-after.jpg";
import p02Before from "../assets/images/gallery/commercial-clearance/pair-02-commercial-flooring-waste-clearance-01/am-rubbish-clearance-commercial-flooring-waste-clearance-01-before.jpg";
import p02After from "../assets/images/gallery/commercial-clearance/pair-02-commercial-flooring-waste-clearance-01/am-rubbish-clearance-commercial-flooring-waste-clearance-01-after.jpg";
import p06Before from "../assets/images/gallery/general-rubbish-clearance/pair-06-side-passage-bagged-waste-clearance-01/am-rubbish-clearance-side-passage-bagged-waste-clearance-01-before.jpg";
import p06After from "../assets/images/gallery/general-rubbish-clearance/pair-06-side-passage-bagged-waste-clearance-01/am-rubbish-clearance-side-passage-bagged-waste-clearance-01-after.jpg";
import p07Before from "../assets/images/gallery/general-rubbish-clearance/pair-07-cardboard-waste-clearance-01/am-rubbish-clearance-cardboard-waste-clearance-01-before.jpg";
import p07After from "../assets/images/gallery/general-rubbish-clearance/pair-07-cardboard-waste-clearance-01/am-rubbish-clearance-cardboard-waste-clearance-01-after.jpg";
import p13After from "../assets/images/gallery/builders-waste/pair-13-garden-builders-waste-clearance-01/am-rubbish-clearance-garden-builders-waste-clearance-01-after.jpg";
import p14After from "../assets/images/gallery/builders-waste/pair-14-rubble-builders-waste-clearance-01/am-rubbish-clearance-rubble-builders-waste-clearance-01-after.jpg";
// pair-16: BEFORE only. The after frame carries a London borough bin — see the note above.
import p16Before from "../assets/images/gallery/general-rubbish-clearance/pair-16-bagged-mixed-waste-clearance-01/am-rubbish-clearance-bagged-mixed-waste-clearance-01-before.jpg";
import p17Before from "../assets/images/gallery/garage-clearance/pair-17-garage-clearance-02/am-rubbish-clearance-garage-clearance-02-before.jpeg";
import p17After from "../assets/images/gallery/garage-clearance/pair-17-garage-clearance-02/am-rubbish-clearance-garage-clearance-02-after.jpeg";

export const galleryPath = "/gallery";

export const meta = {
  title: "Gallery",
  description:
    "Before and after photographs from AM Rubbish Clearance jobs, plus the working shots that go with them. Drag any slider to see the same spot cleared. No stock photography.",
};

export const hero = {
  eyebrow: "Our own photographs",
  heading: "Rubbish Clearance Gallery",
  tagline: "Every photograph on this page is one of our jobs.",
  lead: "Drag the handle across any of the sliders below to see the same spot before we arrived and after we left. Underneath them is everything else we have: single frames, loaded vans, and jobs photographed part-way through. Nothing here is stock and nothing is generated.",
};

/* ------------------------------------------------------------------ comparators */

export interface GalleryComparison {
  pair: BeforeAfterPair;
  /** The line under the slider. Names the job, claims nothing beyond the two frames. */
  caption: string;
}

/**
 * The 13 pairs from gallery.ts, plus `garagePair` from images.ts, which the client confirmed
 * as one job on 2026-08-21 but which had never been rendered anywhere. Its title is set here
 * rather than in images.ts because "Garage clearance" is already the title of pairs.garage,
 * and two identically-named sliders on one page help nobody.
 */
export const comparePairs: GalleryComparison[] = [
  {
    pair: pairs.kitchen,
    caption: "A kitchen full of household items and loose waste, emptied in one visit.",
  },
  {
    pair: pairs.garage,
    caption: "A brick garage packed with a bicycle, tyres and old electronics, cleared to the floor.",
  },
  {
    pair: { ...garagePair, title: "Brick store bays" },
    caption: "Two brick store bays under a lean-to roof, emptied of everything stacked in them.",
  },
  {
    pair: pairs.courtyardRefurb,
    caption: "Sash window frames, bricks and insulation off a brick courtyard, back to clear gravel.",
  },
  {
    pair: pairs.brickPile,
    caption: "Reclaimed bricks and metal beams lifted off the grass. Only brick dust left behind.",
  },
  {
    pair: pairs.outbuildingWaste,
    caption: "Rubble, plasterboard and bagged builders waste cleared from around a timber outbuilding.",
  },
  {
    pair: pairs.greenWaste,
    caption: "A long run of cut branches and green waste taken off a garden edge.",
  },
  {
    pair: pairs.soilTurf,
    caption: "A mound of soil and turf from a garden excavation. Clean soil is priced by weight, not by volume.",
  },
  {
    pair: pairs.frontGardenPackaging,
    caption: "Cardboard, packaging tubes and polystyrene out of a terraced front garden.",
  },
  {
    pair: pairs.sidePassage,
    caption: "Rubble and broken plasterboard carried out of a narrow side passage by hand.",
  },
  {
    pair: pairs.strippedRoom,
    caption: "Dismantled units and lifted flooring out of a room after a refurbishment.",
  },
  {
    pair: pairs.gardenBulky,
    caption: "Pallets, bags and mixed bulky waste out of a garden corner.",
  },
  {
    pair: pairs.parkingBay,
    caption: "A commercial parking bay handed back empty after stored furniture and equipment came out.",
  },
  {
    pair: pairs.bathroomStripOut,
    caption: "An old bath, basin and toilet loaded straight onto the tipper, and the garage floor swept after.",
  },
];

export const compareSection = {
  eyebrow: "Before and after",
  heading: "The Same Spot, Cleared",
  intro: `${comparePairs.length} jobs photographed from the same position before we started and after we finished. Drag the handle across any of them.`,
};

/* ----------------------------------------------------------------- the grid */

export interface GalleryGroup {
  heading: string;
  photos: GalleryPhoto[];
}

/**
 * Grouped so a 40-odd photograph grid can be scanned rather than scrolled. The groups are the
 * kinds of work we are asked about, not invented categories.
 */
export const workingGroups: GalleryGroup[] = [
  {
    heading: "On the vehicle",
    photos: [
      {
        ...img.loadedVehicleFeature,
        caption: "Loaded and ready to leave. Loading, transport and licensed disposal are in every price we quote.",
      },
      {
        ...img.loadedTipperMixed,
        caption: "Furniture, mattresses and bagged waste stacked onto the tipper body.",
      },
      {
        ...img.loadedBulky,
        caption: "Bulky household waste loaded straight from the property.",
      },
      {
        ...img.loadedCardboardVehicle,
        caption: "Cardboard and bulky waste on the van, loaded off a driveway.",
      },
      {
        ...img.brandedVan,
        caption: "The van, on a residential street. It is the one that turns up.",
      },
    ],
  },
  {
    heading: "Houses and flats",
    photos: [
      {
        ...img.houseSofa,
        caption: "A lounge photographed before a house clearance started.",
      },
      {
        ...img.clutteredRoom,
        caption: "Furniture and boxes waiting to come out during a property clearance.",
      },
      {
        ...img.booksRoom,
        caption: "Books and shelving before a flat clearance. Heavy, awkward, and all carried by hand.",
      },
      {
        ...img.householdItems,
        caption: "Bags and household items gathered into one room, which makes the load quicker to work out.",
      },
      {
        ...img.mattressBoxes,
        caption: "A mattress and boxed items ready to go. Mattresses carry an itemised charge on top of the load.",
      },
      {
        ...img.flatPackFurniture,
        caption: "Dismantled wardrobes stacked in a bay-window room, ready to carry down.",
      },
      {
        ...img.mixedHouseholdPile,
        caption: "Mixed household and outdoor waste brought into one pile before loading.",
      },
      {
        ...img.clearedRoom,
        caption: "A rental room after an end-of-tenancy clearance, ready for the check-out inspection.",
      },
    ],
  },
  {
    heading: "Garages and outbuildings",
    photos: [
      {
        ...img.fullGarageBefore,
        caption: "A garage filled front to back with bagged waste and flattened cardboard.",
      },
      {
        ...img.garageStorage,
        caption: "Stored belongings in a garage, photographed before the clearance began.",
      },
      {
        ...img.clearedGarage,
        caption: "A garage cleared and swept, with only ladders, boxes and timber left along the back wall.",
      },
      {
        src: p17Before,
        alt: "Garage packed to the door with rattan garden furniture, a chest freezer, a filing cabinet, bagged waste and broken timber.",
        title: "Garage packed to the door before clearance",
        kind: "real",
        caption: "A garage packed to the door with garden furniture, a chest freezer, a filing cabinet and bagged waste.",
      },
      {
        src: p17After,
        alt: "The same garage with the waste removed and the floor swept, the fridge-freezer, washing machine, cross-trainer and punchbag still in place.",
        title: "The same garage after the waste was removed",
        kind: "real",
        caption: "The same garage with the waste gone and the floor swept, the appliances and gym equipment still in place.",
      },
    ],
  },
  {
    heading: "Gardens and builders waste",
    photos: [
      {
        ...img.gardenRenovation,
        caption: "Renovation waste gathered in a garden while the work was still going on.",
      },
      {
        ...img.gardenSoil,
        caption: "A soil pile in a residential garden. Clean soil is one of the two materials we price by the ton.",
      },
      {
        ...img.concreteMasonryRubble,
        caption: "Concrete and masonry rubble gathered ready for collection. Clean hardcore is priced by weight.",
      },
      {
        ...img.rubbleSideAccess,
        caption: "Broken brick and concrete piled against a house wall, with bagged waste and timber behind it.",
      },
      {
        ...img.bricksRenovation,
        caption: "Reclaimed bricks and renovation materials stacked beside a property.",
      },
      {
        ...img.timberGardenWaste,
        caption: "Timber, plasterboard and bagged waste at an outbuilding. This is the outbuilding job in the sliders above, photographed from the other side.",
      },
      {
        ...img.gardenBuildersWasteBefore,
        caption: "Broken concrete, bagged builders waste and a wheelbarrow on a sandstone patio.",
      },
      {
        src: p13After,
        alt: "The same sandstone patio swept clear with wheelbarrows on it, a rubble pile, tonne bags and a soil heap still at the garden edge.",
        title: "The same patio part-way through the clearance",
        position: "center 55%",
        kind: "real",
        caption: "The same patio part-way through. The rubble, tonne bags and soil heap at the edges were still to come out when this was taken.",
      },
      {
        ...img.rubbleBuildersWasteBefore,
        caption: "Filled aggregate sacks of rubble lined up on excavated ground, ready for collection.",
      },
      {
        src: p14After,
        alt: "Excavated ground beside a house after the rubble sacks were taken, with an open trench, exposed pipework and a broken slab remaining.",
        title: "The same ground after the sacks were taken",
        position: "center 45%",
        kind: "real",
        caption: "The same ground with the sacks gone. This is a live building job rather than a finished clearance — the open trench and the broken slab are the builder's work, still in progress.",
      },
      {
        src: p01Before,
        alt: "Fire-damaged garden with burnt trees, a rusted swing frame and charred furniture on scorched ground.",
        title: "Fire-damaged garden before clearance",
        kind: "real",
        caption: "A fire-damaged garden: burnt trees, a rusted swing frame and charred furniture on scorched ground.",
      },
      {
        src: p01After,
        alt: "The same garden cleared to bare soil, with scorched tree trunks and a cut-back hedge still standing.",
        title: "The same garden cleared to bare soil",
        kind: "real",
        caption: "The same garden cleared to bare soil, with the scorched trunks and the hedge left standing.",
      },
      {
        src: p05Before,
        alt: "Charred decking and a burnt pergola with fire-damaged timber, hose reels and a pressure washer.",
        title: "Charred decking and pergola in the same garden",
        kind: "real",
        caption: "Another corner of the same fire-damaged garden, with a burnt pergola over charred decking.",
      },
      {
        src: p05After,
        alt: "The same corner cleared down to scorched bare earth, with small pieces of charcoal and plastic debris remaining.",
        title: "The same corner cleared to bare earth",
        kind: "real",
        caption: "That corner cleared down to the ground. Fire debris comes out as mixed waste, so it is priced by the load.",
      },
    ],
  },
  {
    heading: "Side access and outside space",
    photos: [
      {
        ...img.baggedWasteSideAccess,
        caption: "Bagged waste lined along a side access, ready to be carried out to the van.",
      },
      {
        ...img.clearedSidePassage,
        caption: "A paved side passage after clearance, swept and walkable again.",
      },
      {
        ...img.clearedExterior,
        caption: "A cleared exterior area beside a house once the waste was off it.",
      },
      {
        src: p06Before,
        alt: "Narrow passage between two buildings filled with tied black sacks, cardboard and a bin at the far end.",
        title: "Tied sacks filling a narrow passage",
        position: "center 40%",
        kind: "real",
        caption: "Tied sacks and packaging filling a narrow passage between two buildings.",
      },
      {
        src: p06After,
        alt: "The same passage cleared and swept, with the drain covers visible and a bin and two boards left at the end.",
        title: "The same passage cleared and swept",
        position: "center 40%",
        kind: "real",
        caption: "The same passage cleared and swept. It is the side passage in the sliders above, photographed earlier in the same job.",
      },
      {
        src: p07Before,
        alt: "Flattened cardboard boxes, flat-pack packaging and polystyrene stacked against a garage door and shed.",
        title: "Flat-pack packaging stacked against a garage",
        position: "center 55%",
        kind: "real",
        caption: "Flattened boxes, flat-pack packaging and polystyrene stacked against a garage door.",
      },
      {
        src: p07After,
        alt: "The same driveway and side path cleared, with wheelie bins and a food caddy left against the garage.",
        title: "The same driveway cleared",
        kind: "real",
        caption: "The same driveway cleared, with only the bins left against the garage.",
      },
      {
        src: p16Before,
        alt: "Bagged mixed waste, timber offcuts and lengths of skirting board stacked against a fence.",
        title: "Bagged mixed waste stacked against a fence",
        position: "center 45%",
        kind: "real",
        caption: "Bagged mixed waste, timber offcuts and skirting board stacked against a fence, ready for collection.",
      },
    ],
  },
  {
    heading: "Commercial and trade",
    photos: [
      {
        ...img.officeBulkBags,
        caption: "Yellow builders bags filled with metal ducting and strip-out waste in a commercial yard.",
      },
      {
        ...img.bulkBags,
        caption: "Bulk bags of commercial waste, filled and ready to lift.",
      },
      {
        ...img.loadingBay,
        caption: "A loading bay outside commercial premises. Where we can get the van decides how a job runs.",
      },
      {
        ...img.parkingAccess,
        caption: "Marked parking and access for the clearance vehicle.",
      },
      {
        src: p02Before,
        alt: "Stripped-out laminate flooring, worktops and wall panels piled on tarmac outside a commercial building.",
        title: "Strip-out waste outside a commercial building",
        kind: "real",
        caption: "Stripped-out laminate flooring, worktops and panels piled on the tarmac outside a commercial building.",
      },
      {
        src: p02After,
        alt: "The same tarmac area with the pile removed, dust sheets laid down, a grit bin, wheelie bins and a few boards remaining.",
        title: "The same area with the strip-out waste removed",
        kind: "real",
        caption: "The same area with the pile gone. The fit-out was still running when this was taken — the dust sheets are down and offcuts are still at the edges.",
      },
    ],
  },
];

export const workingSection = {
  eyebrow: "Everything else",
  heading: "The Rest of the Work",
  intro:
    "Single frames from the same jobs, and from clearances where only one usable picture exists. Where a photograph was taken part-way through, the caption says so.",
};

/* ------------------------------------------------------------------ provenance */

export const provenanceSection = {
  eyebrow: "Where these came from",
  heading: "About These Photographs",
  body: [
    "Every picture on this page was taken on one of our own jobs, on a phone, usually while the van was still being loaded. There is no stock photography here and nothing on this page is generated. If a photograph is on it, we did the work in it.",
    "Some frames are held back. Where a picture shows a house number, a neighbouring business's signage, or anything else that would identify somebody who did not ask to be on our website, it stays off the site. That is why a few of the jobs below appear as a single photograph rather than a pair.",
    "And where a job was still running when the picture was taken, the caption says so. A patio swept clear with the rubble still stacked at the edge is an honest picture of a clearance in progress. Presenting it as a finished result would not be.",
  ],
  cta: { label: "Send photos, get a price", href: "/contact" },
  secondary: { label: "See the price list", href: "/prices" },
  note: business.sameDayLine,
};
