/**
 * Before/after photograph registry — the client's own job photographs.
 *
 * Source: the "B&A Gallery (from old site)" delivery, 36 files in 18 matched pairs, imported
 * to src/assets/images/gallery/{service}/pair-NN-{slug}/. Alt text is the client's own, copied
 * verbatim from am-rubbish-clearance-gallery-alt-text.json. Every file is genuine photography
 * (kind: "real") — the delivery notes confirm no AI generation and no invented GPS data.
 *
 * Second source: a WhatsApp batch of 17 photographs sent on 2026-08-23, imported as pairs 19-23.
 * Four of those 17 were already on the site (perceptual-hash distance 0-1) and were dropped:
 * the cardboard front garden, the Jewson rubble sacks (pair 14 before), the covered parking bay
 * (pair 04 after) and the burnt garden (pair 05 before). Three more were left out: the open
 * excavated trench (a live site, not a finished clearance), a second angle of the pair-05 garden,
 * and the empty bay-window room with new carpet, whose panelling does not match the room in the
 * frame it arrived beside - so the two are different rooms and cannot be presented as a pair.
 * Alt text for pairs 19-23 was written here, not supplied, and describes only what is visible.
 *
 * ONLY the pairs below are cleared for the site. Each was checked frame by frame against its
 * partner; the rest of the 18 stay on disk, unreferenced, for the reasons in HELD BACK.
 *
 * Pair 10 note: the two source files arrived transposed (the file named "before" was the
 * cleared kitchen). They were swapped on disk on 2026-08-22, so the client's alt text — which
 * is keyed to the filename — is now correct.
 *
 * HELD BACK FROM THE COMPARATOR. These pairs are not in `pairs` below and must never be shown
 * behind a before/after wipe. Most of them ARE on /gallery, as single captioned photographs in
 * the PhotoGrid section, where no before/after claim is made — see src/data/galleryPage.ts.
 *
 *  - pair-03 (commercial refurbishment): a third party's salon signage and its full service
 *    list are legible in both frames. BARRED FROM THE SITE ENTIRELY, not just from the
 *    comparator. Needs that business's written consent, or the signage blurred.
 *  - pair-16 (bagged mixed waste): the AFTER frame's wheelie bin is branded Waltham Forest — a
 *    London borough outside the service area, so that frame is BARRED. The BEFORE frame carries
 *    no legible branding and is on /gallery, captioned without a location.
 *  - pair-02, pair-13, pair-14, pair-17: the "after" frame still shows waste, tools or an open
 *    trench. Honest mid-job shots, but they do not read as a finished result. On /gallery with
 *    captions that say the job was still running.
 *  - pair-06: same side passage as pair-08, photographed at an earlier stage of the same job.
 *    Using both as pairs would present one job as two. On /gallery, captioned as the same job.
 *  - pair-01, pair-05, pair-07: usable but the camera angle moves between frames, so they do
 *    not read as a matched pair. On /gallery as single photographs; pair-05 is captioned as
 *    another corner of the pair-01 garden, because it is the same property.
 */
import type { BeforeAfterPair } from "./servicePages/types";

/* Pair 04 — commercial parking bay */
import parkingBayBefore from "../assets/images/gallery/commercial-clearance/pair-04-parking-area-storage-clearance-01/am-rubbish-clearance-parking-area-storage-clearance-01-before.jpg";
import parkingBayAfter from "../assets/images/gallery/commercial-clearance/pair-04-parking-area-storage-clearance-01/am-rubbish-clearance-parking-area-storage-clearance-01-after.jpg";

/* Pair 08 — side passage, builders waste */
import sidePassageBefore from "../assets/images/gallery/builders-waste/pair-08-side-passage-builders-waste-clearance-01/am-rubbish-clearance-side-passage-builders-waste-clearance-01-before.jpg";
import sidePassageAfter from "../assets/images/gallery/builders-waste/pair-08-side-passage-builders-waste-clearance-01/am-rubbish-clearance-side-passage-builders-waste-clearance-01-after.jpg";

/* Pair 09 — residential room stripped after a refurbishment */
import strippedRoomBefore from "../assets/images/gallery/builders-waste/pair-09-residential-refurbishment-waste-clearance-01/am-rubbish-clearance-residential-refurbishment-waste-clearance-01-before.jpg";
import strippedRoomAfter from "../assets/images/gallery/builders-waste/pair-09-residential-refurbishment-waste-clearance-01/am-rubbish-clearance-residential-refurbishment-waste-clearance-01-after.jpg";

/* Pair 10 — kitchen, house clearance */
import kitchenBefore from "../assets/images/gallery/house-clearance/pair-10-kitchen-house-clearance-01/am-rubbish-clearance-kitchen-house-clearance-01-before.jpg";
import kitchenAfter from "../assets/images/gallery/house-clearance/pair-10-kitchen-house-clearance-01/am-rubbish-clearance-kitchen-house-clearance-01-after.jpg";

/* Pair 11 — garage */
import garageBefore from "../assets/images/gallery/garage-clearance/pair-11-garage-clearance-01/am-rubbish-clearance-garage-clearance-01-before.jpg";
import garageAfter from "../assets/images/gallery/garage-clearance/pair-11-garage-clearance-01/am-rubbish-clearance-garage-clearance-01-after.jpg";

/* Pair 12 — garden corner, mixed bulky waste */
import gardenBulkyBefore from "../assets/images/gallery/garden-clearance/pair-12-garden-mixed-waste-clearance-01/am-rubbish-clearance-garden-mixed-waste-clearance-01-before.jpg";
import gardenBulkyAfter from "../assets/images/gallery/garden-clearance/pair-12-garden-mixed-waste-clearance-01/am-rubbish-clearance-garden-mixed-waste-clearance-01-after.jpg";

/* Pair 15 — soil and turf */
import soilTurfBefore from "../assets/images/gallery/garden-clearance/pair-15-garden-soil-turf-clearance-01/am-rubbish-clearance-garden-soil-turf-clearance-01-before.jpg";
import soilTurfAfter from "../assets/images/gallery/garden-clearance/pair-15-garden-soil-turf-clearance-01/am-rubbish-clearance-garden-soil-turf-clearance-01-after.jpg";

/* Pair 18 — garden green waste (the only pair shot landscape in both frames) */
import greenWasteBefore from "../assets/images/gallery/garden-clearance/pair-18-garden-green-waste-clearance-01/am-rubbish-clearance-garden-green-waste-clearance-01-before.jpeg";
import greenWasteAfter from "../assets/images/gallery/garden-clearance/pair-18-garden-green-waste-clearance-01/am-rubbish-clearance-garden-green-waste-clearance-01-after.jpeg";

/* Pair 19 — front garden packaging waste. The "before" frame is also img.cardboardItems. */
import frontGardenPackagingBefore from "../assets/images/gallery/general-rubbish-clearance/pair-19-front-garden-packaging-clearance-01/am-rubbish-clearance-front-garden-packaging-clearance-01-before.jpg";
import frontGardenPackagingAfter from "../assets/images/gallery/general-rubbish-clearance/pair-19-front-garden-packaging-clearance-01/am-rubbish-clearance-front-garden-packaging-clearance-01-after.jpg";

/* Pair 20 — reclaimed brick pile on a lawn */
import brickPileBefore from "../assets/images/gallery/builders-waste/pair-20-reclaimed-brick-pile-clearance-01/am-rubbish-clearance-reclaimed-brick-pile-clearance-01-before.jpg";
import brickPileAfter from "../assets/images/gallery/builders-waste/pair-20-reclaimed-brick-pile-clearance-01/am-rubbish-clearance-reclaimed-brick-pile-clearance-01-after.jpg";

/* Pair 21 — builders waste against a timber outbuilding */
import outbuildingWasteBefore from "../assets/images/gallery/builders-waste/pair-21-outbuilding-builders-waste-clearance-01/am-rubbish-clearance-outbuilding-builders-waste-clearance-01-before.jpg";
import outbuildingWasteAfter from "../assets/images/gallery/builders-waste/pair-21-outbuilding-builders-waste-clearance-01/am-rubbish-clearance-outbuilding-builders-waste-clearance-01-after.jpg";

/* Pair 22 — bathroom strip-out cleared from a garage. The vehicle number plate in the
   "before" frame is blurred; the original is in the 2026-08-23 batch if it is ever wanted. */
import bathroomStripOutBefore from "../assets/images/gallery/builders-waste/pair-22-bathroom-strip-out-waste-clearance-01/am-rubbish-clearance-bathroom-strip-out-waste-clearance-01-before.jpg";
import bathroomStripOutAfter from "../assets/images/gallery/builders-waste/pair-22-bathroom-strip-out-waste-clearance-01/am-rubbish-clearance-bathroom-strip-out-waste-clearance-01-after.jpg";

/* Pair 23 — courtyard cleared of refurbishment waste */
import courtyardRefurbBefore from "../assets/images/gallery/builders-waste/pair-23-courtyard-refurbishment-waste-clearance-01/am-rubbish-clearance-courtyard-refurbishment-waste-clearance-01-before.jpg";
import courtyardRefurbAfter from "../assets/images/gallery/builders-waste/pair-23-courtyard-refurbishment-waste-clearance-01/am-rubbish-clearance-courtyard-refurbishment-waste-clearance-01-after.jpg";

export const pairs = {
  parkingBay: {
    title: "Commercial parking bay",
    before: {
      src: parkingBayBefore,
      alt: "Parking bay filled with wrapped furniture, equipment and containers before clearance.",
      kind: "real",
    },
    after: {
      src: parkingBayAfter,
      alt: "Empty parking bay after stored furniture and equipment have been removed.",
      kind: "real",
    },
  },

  sidePassage: {
    title: "Side passage, builders waste",
    before: {
      src: sidePassageBefore,
      alt: "Side passage filled with rubble, broken plasterboard and bagged builders waste before clearance.",
      kind: "real",
    },
    after: {
      src: sidePassageAfter,
      alt: "Side passage after rubble, plasterboard and builders waste have been removed.",
      kind: "real",
    },
  },

  strippedRoom: {
    title: "Room cleared after a refurbishment",
    before: {
      src: strippedRoomBefore,
      alt: "Residential room filled with dismantled units, flooring and refurbishment waste before clearance.",
      kind: "real",
    },
    after: {
      src: strippedRoomAfter,
      alt: "Empty residential room after dismantled units, flooring and refurbishment waste have been removed.",
      kind: "real",
    },
  },

  kitchen: {
    title: "Kitchen clearance",
    before: {
      src: kitchenBefore,
      alt: "Cluttered kitchen with household items and loose waste before clearance.",
      kind: "real",
    },
    after: {
      src: kitchenAfter,
      alt: "Kitchen cleared of loose household items and rubbish.",
      kind: "real",
    },
  },

  garage: {
    title: "Garage clearance",
    before: {
      src: garageBefore,
      alt: "Small brick garage packed with a bicycle, tyres, old electronics and stored items before clearance.",
      kind: "real",
    },
    after: {
      src: garageAfter,
      alt: "Small brick garage cleared of the bicycle, tyres, electronics and stored items.",
      kind: "real",
    },
  },

  gardenBulky: {
    title: "Garden clearance, mixed bulky waste",
    before: {
      src: gardenBulkyBefore,
      alt: "Garden corner filled with pallets, bags and mixed bulky waste before clearance.",
      kind: "real",
    },
    after: {
      src: gardenBulkyAfter,
      alt: "Garden corner after pallets, bags and mixed bulky waste have been removed.",
      kind: "real",
    },
  },

  soilTurf: {
    title: "Soil and turf removal",
    before: {
      src: soilTurfBefore,
      alt: "Large mound of soil, turf and garden excavation waste before removal.",
      kind: "real",
    },
    after: {
      src: soilTurfAfter,
      alt: "Garden area after the mound of soil, turf and excavation waste has been cleared.",
      kind: "real",
    },
  },

  greenWaste: {
    title: "Garden green waste",
    before: {
      src: greenWasteBefore,
      alt: "Long pile of cut branches and green garden waste beside a fence before collection.",
      kind: "real",
    },
    after: {
      src: greenWasteAfter,
      alt: "Garden edge after the pile of cut branches and green waste has been removed.",
      kind: "real",
    },
  },

  frontGardenPackaging: {
    title: "Front garden, packaging waste",
    before: {
      src: frontGardenPackagingBefore,
      alt: "Cardboard boxes, packaging tubes and polystyrene piled in a terraced house front garden before clearance.",
      kind: "real",
    },
    after: {
      src: frontGardenPackagingAfter,
      alt: "The same front garden cleared back to gravel after the cardboard and packaging waste was removed.",
      kind: "real",
    },
  },

  brickPile: {
    title: "Reclaimed brick pile",
    before: {
      src: brickPileBefore,
      alt: "Large pile of reclaimed bricks and metal beams left on grass beside a hedge before removal.",
      kind: "real",
    },
    after: {
      src: brickPileAfter,
      alt: "The same strip of garden cleared, with only brick dust left where the pile stood.",
      kind: "real",
    },
  },

  outbuildingWaste: {
    title: "Builders waste beside an outbuilding",
    before: {
      src: outbuildingWasteBefore,
      alt: "Rubble, plasterboard, cardboard and bagged builders waste piled against a timber outbuilding.",
      kind: "real",
    },
    after: {
      src: outbuildingWasteAfter,
      alt: "The same ground beside the timber outbuilding cleared, with the compost bins visible again.",
      kind: "real",
    },
  },

  bathroomStripOut: {
    title: "Bathroom strip-out, garage",
    before: {
      src: bathroomStripOutBefore,
      alt: "Old bath, basin, toilet, tiles and trade bags stacked in a garage doorway beside the tipper truck.",
      kind: "real",
    },
    after: {
      src: bathroomStripOutAfter,
      alt: "The same garage floor swept clear after the bathroom strip-out waste was loaded and taken away.",
      kind: "real",
    },
  },

  courtyardRefurb: {
    title: "Courtyard, refurbishment waste",
    before: {
      src: courtyardRefurbBefore,
      alt: "Old sash window frames, bricks, insulation and cardboard piled across a brick courtyard before clearance.",
      kind: "real",
    },
    after: {
      src: courtyardRefurbAfter,
      alt: "The same courtyard cleared back to gravel, with the bin store and wall clear again.",
      kind: "real",
    },
  },
} satisfies Record<string, BeforeAfterPair>;
