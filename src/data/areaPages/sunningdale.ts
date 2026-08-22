/**
 * /service-areas/sunningdale — content. Every local claim traces to research/sunningdale.md
 * (Census 2021 via Nomis for the Sunningdale & Cheapside ward E05012512; Sunningdale Parish
 * Council's A30 level-crossing closure notice, issued by Centurion for Network Rail; Surrey County
 * Council's community recycling centre and van permit rules; RBWM neighbourhood plan pages).
 *
 * Sunningdale shares the Royal Borough and the Ascot, Sunninghill and Sunningdale Neighbourhood
 * Plan with the Ascot page, and Ascot is its nearest neighbour on this site. The Ascot page already
 * carries the plan's "narrow, congested roads" description, the London Road resident-permit bays,
 * the race-week road orders, the RBWM/Bracknell Forest boundary and the Stafferton Way and Longshot
 * Lane comparison. This page must NOT restate them. Its own material is the A30 level crossing, the
 * Surrey recycling centres it is barred from, and a ward with more flats than expected.
 *
 * Do not add: a drive time, response time or any distance, how often or for how long the barriers
 * are down, a ward-level 65+ share (TS007A is not published for 2022 wards), RBWM bulky or garden
 * waste prices (not verified), quotations from the neighbourhood plan (Ascot has them), named golf
 * clubs, hotels, schools or private estates, house prices, "exclusive" framing of any kind, or
 * advice on planning, conservation areas or Green Belt.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const sunningdale: AreaPageData = {
  slug: "sunningdale",
  meta: {
    title: `Rubbish Removal Sunningdale | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Sunningdale from ${fromPriceText} a load — house, flat, garden and probate clearance across SL5, booked as a timed visit around the A30 and the level crossing. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Sunningdale — long-held houses with full lofts and garages, flats near the station, and timed visits on an A30 that stops every time the barriers come down. Priced by the load from photographs, with loading and licensed disposal included.`,
    image: img.clutteredRoom, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why can't you take Sunningdale waste to the nearest tip?",
    capsule:
      "Because the nearest sites are in Surrey and Sunningdale is not. Surrey checks proof of residency at the gate, issues a resident window sticker, and only admits vans and trailers to nine named sites — none of which a Royal Borough household may use.",
    paragraphs: [
      "Surrey County Council's community recycling centres are for Surrey residents only. On a first visit you have to produce a driving licence, a council tax bill, a recent utility bill or a V5 logbook, and staff issue a window sticker to be shown every time after that. Bringing anything in a van, a pickup or on a trailer needs a separate permit, and those permits are valid at just nine sites — Camberley, Earlswood, Epsom, Guildford, Leatherhead, Lyne, Shepperton, Witley and Woking. Sunningdale is in the Royal Borough of Windsor and Maidenhead, so none of that applies to it: the county line, not the mileage, is what closes those gates.",
      "Which leaves the borough's own household waste site at the far end of the borough, a van permit for every visit, and a return trip along the A30 through a level crossing. For a car boot of garden waste that is an afternoon. For a garage, a loft or a house it is not a plan at all.",
      `So we price by the load, from ${fromPriceText} a quarter load, quoted from photographs before anything is booked. We load it, we carry it, and the disposal is documented under a public waste carrier registration — no residency checks, no permits and no stickers.`,
    ],
    image: img.parkingAccess, // <!-- REAL IMAGE PREFERRED -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Sunningdale?",
    capsule: `${costSentence} A flat is often a quarter load; a house with a loft, a garage and a shed is usually several.`,
    note: "Worth knowing before you compare: the self-service route from Sunningdale is genuinely poor. The recycling centres across the county boundary are closed to Royal Borough households whatever the distance, and the borough's own site needs a permit for every van visit. A load price with the labour and the disposal in it is usually the only route that actually works from here.",
  },
  services: {
    heading: "Clearance services in Sunningdale",
    capsule:
      "Long-tenure houses on generous plots, a bigger share of flats than the village's reputation suggests, and one main road through the middle that a railway interrupts.",
    items: [
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "42.8% of the ward is detached and 62.2% of households have two or more spare rooms, with 42.2% owning outright — whole houses cleared room by room, loft, garage and outbuildings in the same quote.",
      },
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "22.3% of households live in purpose-built flats and 2.8% in converted or shared houses, most of them near the station and the A30 — stairs or a lift, shared entrances and nowhere to leave a vehicle.",
      },
      {
        slug: "wait-and-load",
        emphasis: "primary",
        line: "One main road through the village with a level crossing on it — so a booked slot where we arrive, load what you point at and clear the space again is often the sensible shape for the job.",
      },
      {
        slug: "property-clearance",
        emphasis: "secondary",
        line: "With 42.2% of households owning outright, much of the work is estates, downsizes and refurbishment of long-held houses — kitchens, bathrooms, flooring, fitted wardrobes and old furniture.",
      },
      {
        slug: "garden-clearance",
        emphasis: "secondary",
        line: "Mature plots on the wooded edges of the village and the parish allotments — green waste, prunings, sheds, greenhouses and fence runs, taken as loads rather than bags.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "secondary",
        line: "20.8% of households rent privately, mostly the flats and smaller houses near the station — furniture, white goods and leftovers cleared to the check-out date.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "supporting",
        line: "A village parade rather than an industrial estate, so commercial work here is small premises, storerooms and fit-out waste, cleared around opening hours.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "Suite-sized office work — desks, chairs, pedestals, cabinets and cabling — rather than whole floors.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Sunningdale",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bin bags.",
    accessNote:
      "Sunningdale access note: tell us which side of the crossing you are on and where a vehicle can stand. The A30 through the village carries the level crossing at the station, between Broomhall Lane and Ridge Mount Road, so we plan the approach and the timing rather than assuming a clear run through.",
  },
  access: {
    heading: "Collection access in Sunningdale",
    capsule:
      "A main road with a railway across it, flats with no loading area, and a county boundary that decides where waste can legally go. All of it is easier to plan before the day than on it.",
    points: [
      {
        icon: "alert-triangle",
        title: "The crossing is on the A30 itself",
        body: "The level crossing sits at Sunningdale station on the A30 London Road, between its junctions with Broomhall Lane and Ridge Mount Road — the through road, not a side street. We plan the approach around it and tell you which side we will be working from.",
      },
      {
        icon: "map-pin",
        title: "The way round is long",
        body: "When the crossing was closed for Network Rail works, the published diversion ran from the A30 at Grove End to the A322, south past junction 3 of the M3, then via the A319 and Chobham back to the A30 — with vehicles over 7.5 tonnes sent via the M25 and M3. That is the shape of the village: one road through, and a wide detour if it is shut.",
      },
      {
        icon: "scale",
        title: "A county line you cannot cross with waste",
        body: "Surrey's recycling centres check proof of residency at the gate and issue a resident window sticker; van and trailer permits are valid at nine named sites only. Sunningdale is in the Royal Borough, so those gates are closed to it regardless of how near they are.",
      },
      {
        icon: "building",
        title: "Flats with nowhere to load",
        body: "More than one household in five here is in a purpose-built flat, mostly near the station and the A30 where stopping is awkward. Tell us the floor, whether there is a lift and where the vehicle can legally stand, and we agree the time before we come.",
      },
      {
        icon: "house",
        title: "Drives, gates and long carries",
        body: "On the larger plots the question is never parking — it is the gate width, the gravel and how far a wardrobe or a mower has to travel. A photo of the frontage alongside the room photos is usually enough to get the crew right.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, which anyone can look up on the public register before we load. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "What are Sunningdale homes like to clear?",
    capsule:
      "42.8% detached, 72.2% owner-occupied with 42.2% of all households owning outright, and 62.2% holding two or more spare rooms — alongside 22.3% living in purpose-built flats (Census 2021).",
    paragraphs: [
      "Two jobs live in the same ward. The first is the long-tenure house: owned outright, held for decades, with a loft, a garage, a shed and at least one room that stopped being a bedroom a long time ago. Only 2.0% of households here are overcrowded, which is another way of saying nothing has ever had to be thrown out. Those clearances are measured in loads, not items, and they usually take longer to sort than to carry.",
      "The second is the flat. 22.3% of households live in purpose-built blocks and another 2.8% in converted or shared houses, most of them near the station where the A30 runs and where stopping is hardest. Those are small, quick, timed jobs — but they need the loading position agreed beforehand, because there is nowhere to work it out on arrival.",
      "Between the two sits a rental market of 20.8%, almost all of it private rather than social — only 0.9% of households here rent from the council. So instructions come from owners, families, executors and the occasional letting agent, and the clearance is nearly always somebody's own decision rather than a landlord's schedule.",
    ],
    scenarios: [
      {
        title: "A family house cleared for an estate",
        body: "Rooms, loft, garage and garden buildings emptied before a sale, with documents, photographs and anything the family wants kept set aside first. We quote the loads from photographs and confirm the disposal in writing at the end.",
      },
      {
        title: "A flat near the station between occupants",
        body: "Furniture, white goods and leftovers from a one or two-bedroom flat, carried down to a vehicle standing where we agreed in advance. Booked to your date, with the communal areas left as we found them.",
      },
      {
        title: "A garden and outbuildings after years of storage",
        body: "A shed and greenhouse dismantled, old fencing, prunings and the things that migrated to the bottom of the garden. Tell us roughly what the structures are made of — glass and concrete change the weight more than the volume.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Sunningdale",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) with a price set by the load, a slot booked around the crossing rather than in spite of it, and disposal confirmed in writing.`,
    points: areaProofPoints(
      `Sunningdale sits on our regular round from ${business.baseArea}, between the Royal Borough villages and the Surrey side of the A30 — so we plan the approach and the standing position before the day, not on your driveway.`,
    ),
    image: img.houseSofa,
  },
  serviceLinks: {
    intro:
      "All eight services run in Sunningdale at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Sunningdale rubbish clearance — frequently asked questions",
    intro: "Answers for the village, Broomhall, Shrubs Hill and the roads either side of the A30. Anything not covered here, send photos and ask.",
    items: [
      {
        question: "How much does rubbish removal cost in Sunningdale?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A flat is often a quarter or half load; a house with a loft and a garage is usually several.`,
      },
      {
        question: "Can I take my own waste to a recycling centre in Surrey?",
        answer: "No. Surrey's sites are for Surrey residents only — proof of address at the gate, a resident window sticker afterwards, and van or trailer permits valid at nine named sites — and Sunningdale is in the Royal Borough.",
      },
      {
        question: "Will the level crossing hold up the collection?",
        answer: "We plan around it rather than through it: the crossing is on the A30 itself at the station, so we agree which side we are working from and book a time. We never quote a journey time, because nobody can promise one on that road.",
      },
      {
        question: "Can you clear a whole house including the loft, garage and outbuildings?",
        answer: "Yes, and here it is the usual job — 62.2% of households in this ward have two or more spare rooms. Send photos of every room plus the loft hatch, the garage and anything at the bottom of the garden.",
      },
      {
        question: "Do you clear flats near the station?",
        answer: "Yes — more than one household in five here is in a purpose-built flat. Tell us the floor, whether there is a lift and where a vehicle can legally stand, and the carry is priced into the load.",
      },
      {
        question: "Where will the vehicle stand if we are on the A30?",
        answer: "Somewhere legal and agreed in advance, which usually means a side road or your own drive rather than the main road itself. A short extra carry is better than a vehicle parked where it should not be.",
      },
      {
        question: "We are downsizing — can you take only part of the house?",
        answer: "Yes. You point at what is going and we leave the rest, whether that is one room, the garage or everything except what you are taking with you.",
      },
      {
        question: "Can you clear the shed, the greenhouse and the old fencing?",
        answer: "Yes, dismantled and taken as part of the load. Glass, concrete posts and paving affect the weight more than the volume, so mention them when you send the photos.",
      },
      {
        question: "Do you clear rented properties between tenancies?",
        answer: "Yes — 20.8% of households here rent privately, so it is regular work. Give us the check-out date and the slot is booked to it.",
      },
      {
        question: "Do you take mattresses, sofas and white goods?",
        answer: "Yes, all three, and they go into the load price rather than being charged separately. Fridges and freezers are handled apart from general waste, so tell us if there are any.",
      },
      {
        question: "Do you clear shop units and small premises in the village?",
        answer: "Yes — parade units, storerooms and small offices, worked around opening hours rather than through them. There is no industrial estate here, so most commercial jobs are van-sized.",
      },
      {
        question: "How do I check your waste carrier registration?",
        answer: `Look up ${reg} on the Environment Agency's public register, and ${business.name} on Companies House under number ${business.companyNumber}. Both are public, and worth checking for anyone you let load a vehicle.`,
      },
    ],
  },
  nearby: {
    intro: "We cover the villages either side of the Berkshire and Surrey boundary around Sunningdale.",
  },
  cta: {
    heading: "Ready to clear your Sunningdale property?",
    subheading: "Send photos, get a price.",
    body: `A whole house before a sale, a loft and garage on a downsize, a flat near the station or a garden that has got away — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
