/**
 * /service-areas/virginia-water — content. Every local claim traces to research/virginia-water.md
 * (Census 2021 via Nomis for the Virginia Water ward E05012899; the Virginia Water Neighbourhood
 * Plan 2024–2035, Referendum Version, March 2026, published by the Virginia Water Neighbourhood
 * Forum, including its Design Code and character-area analysis).
 *
 * All three nearby areas are pages about waste RULES: Chertsey owns Lyne's opening days, the
 * no-pedestrian-access rule, Surrey's vehicle permit and Runnymede's bulky refusal; Egham owns the
 * private-rented share, HMO licensing, Magna Square and the 2.10 m car-park heights; Sunningdale
 * owns the A30 level crossing and the Surrey-residency rule. This page must not restate any of
 * them beyond a single clause. Its own material is the Wentworth Estate's private roads under the
 * Wentworth Estate Act 1964, the plot and house sizes, the gated developments, the 12 ft rail
 * bridge on Trumps Green Road and a village at a fraction of Egham's density.
 *
 * Do not add: a drive time, response time or distance; the plan's 3.5-tonne routing as a
 * restriction in force (it is an aspiration in the plan, nothing more); a ward-level 65+ share
 * (TS007A is not published for 2022 wards); Runnymede garden-waste or bulky prices (not verified);
 * any claimed relationship with the Wentworth Estate, WERC, the Wentworth Club, the Crown Estate,
 * a residents' association or a managing agent; any named golf club, hotel or school; any claim of
 * working inside Windsor Great Park or on Crown Estate land; planning, covenant, Green Belt,
 * conservation-area, tree or WERC-compliance advice; house prices, celebrity residents or
 * "exclusive" and luxury framing; lake, film-set or sanatorium history.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const virginiaWater: AreaPageData = {
  slug: "virginia-water",
  meta: {
    title: `Rubbish Removal Virginia Water | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Virginia Water from ${fromPriceText} a load — large houses, grounds, basements, gated developments and flats across GU25, booked as a timed visit. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Virginia Water — very large detached houses on private estate roads, grounds measured in acres, gated developments with their own rules, and flats above the parades by the station. Priced by the load from photographs, with loading and licensed disposal included.`,
    image: img.booksRoom, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why does a Virginia Water clearance need planning first?",
    capsule:
      "Because the houses are bigger than almost anything else on our patch, a lot of the roads are private rather than adopted, and several of the developments are gated. None of that is difficult — but none of it can be worked out on the doorstep.",
    paragraphs: [
      "Take the scale first. Half the ward is detached, and the village's own neighbourhood plan records that four-bedroom-plus detached houses make up half of the Wentworth Estate and more than nine in ten of Wentworth West — where plots run from one acre to twelve, houses typically exceed 8,000 square feet, and some basements are larger than the ground floor. Wentworth East is smaller in every dimension, at a third of an acre to an acre and generally under 6,000 square feet, but still far above the average house on our round. A clearance at that scale is a sequence of visits, not a van.",
      "Then the roads. The Wentworth Estate was the first estate in the country to be protected by an Act of Parliament, in 1964, and its roads are private — maintained by the Wentworth Estate Roads Committee, which enforces the covenants and its own design code. Three roads sold off in the 1950s, Morella Close, Trotsworth Avenue and Harpesford Avenue, are adopted and sit outside those guidelines, so the road status genuinely changes street by street. Virginia Park and St Ann's are gated and run to their own arrangements, as is Augustus House by the station.",
      `So we ask for the address and the photographs before anything else, and we price by the load — from ${fromPriceText} a quarter load — with the labour and the licensed disposal in the figure. We arrive when we said we would, load, and leave the road clear.`,
    ],
    image: img.gardenSoil,
  },
  pricing: {
    heading: "How much does rubbish removal cost in Virginia Water?",
    capsule: `${costSentence} A flat above the parade is often a quarter load; a house with a basement, a double garage and grounds is usually several visits.`,
    note: "For the larger houses the useful question is not the price of one load but how many, and in what order. Send photographs room by room, including the basement, the garage and anything stored outside, and we will set out the loads and the sequence in writing before you commit to anything.",
  },
  services: {
    heading: "Clearance services in Virginia Water",
    capsule:
      "Ranked by what this village actually generates: very large houses first, the grounds around them second, and a small but real cluster of flats near the station third.",
    items: [
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "50.3% of the ward is detached, 74.9% owner-occupied with 40.8% owning outright, and 68.8% of households hold two or more spare rooms — whole houses cleared room by room, including basements, garages and outbuildings.",
      },
      {
        slug: "garden-clearance",
        emphasis: "primary",
        line: "Grounds running from a third of an acre to twelve, with hedged and open boundaries rather than walls — prunings, cut material, greenhouses, old fencing and everything that has drifted to the back of the plot, taken as loads.",
      },
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "14.5% of the ward lives in purpose-built flats, most of them above the parades and near the station, and several blocks here are gated or for older residents — stairs, lifts, entryphones and agreed loading positions.",
      },
      {
        slug: "property-clearance",
        emphasis: "secondary",
        line: "Estates, downsizes and strip-outs before a refurbishment — kitchens, bathrooms, flooring and fitted furniture from houses where the basement is a floor in its own right.",
      },
      {
        slug: "wait-and-load",
        emphasis: "secondary",
        line: "On a private estate road or at a gated entrance the sensible shape is a booked slot: we arrive, load what you point at and clear the road again in the same visit.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "secondary",
        line: "20.4% of households rent privately, 17.2% through a landlord or letting agency — from flats over the shops to whole houses on the Estate, cleared to the check-out date.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "supporting",
        line: "Two small parades and no industrial estate, so commercial work here is shop units, storerooms and fit-out waste, worked around opening hours.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "Suite-sized office work only — desks, chairs, cabinets and cabling. The village's last sizeable office block was converted to flats in 2018.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Virginia Water",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bin bags.",
    accessNote:
      "Virginia Water access note: tell us whether the road is private or adopted, whether there is a gate or a barrier, and where a vehicle can stand. If the route runs under the railway bridge on Trumps Green Road, say so — the village's plan records a 12 ft height limit there that restricts access for larger vehicles.",
  },
  access: {
    heading: "Collection access in Virginia Water",
    capsule:
      "Private roads, gated entrances, a low bridge and grounds where the carry is longer than the drive. Every one of those is straightforward once it is known in advance.",
    points: [
      {
        icon: "key",
        title: "Private roads, not council roads",
        body: "Much of the Wentworth Estate is served by private roads maintained by the Wentworth Estate Roads Committee under the Wentworth Estate Act 1964. We work to whatever the road's arrangements are and keep the vehicle out of the way of residents, cyclists and golf buggies — but we need to know before we set off, not on arrival.",
      },
      {
        icon: "map-pin",
        title: "Adopted roads in the middle of it",
        body: "Morella Close, Trotsworth Avenue and Harpesford Avenue were sold off in the 1950s and are adopted roads outside the Estate's guidelines. Road status changes street by street here, so we confirm the address rather than assume from the postcode.",
      },
      {
        icon: "building",
        title: "Gated developments",
        body: "Virginia Park and St Ann's are gated, and Augustus House by the station is a gated block of 66 apartments. Tell us how a vehicle gets in, who needs notice and whether there is a time window, and we book to that rather than turning up and waiting at a barrier.",
      },
      {
        icon: "alert-triangle",
        title: "A 12 ft bridge on Trumps Green Road",
        body: "Trumps Green Road crosses the railway on a bridge with a 12 ft height limit, which the neighbourhood plan records as restricting access for larger vehicles. If your address sits beyond it, we route around it and size the vehicle accordingly.",
      },
      {
        icon: "house",
        title: "Long carries, not tight parking",
        body: "On a plot of an acre or more the constraint is rarely where to park — it is the gate width, the gravel, the steps and how far a wardrobe or a mower has to travel to reach the vehicle. A photograph of the frontage alongside the room photos gets the crew and the time right.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, which anyone can look up on the public register before we load a thing. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "What are Virginia Water homes like to clear?",
    capsule:
      "50.3% detached, 74.9% owned with 40.8% of all households owning outright, and 68.8% holding two or more spare rooms — in a village of roughly 6,500 people at an average of 428 residents per square kilometre (Census 2021; Virginia Water Neighbourhood Plan).",
    paragraphs: [
      "The defining job here is the long-held large house. Four-bedroom-plus detached homes are half the Wentworth Estate and over nine in ten of Wentworth West, where plots run to twelve acres and some basements are larger than the ground floor above them. Two in five households across the ward own outright, and the average age in the neighbourhood is 46 against 39 across Runnymede — so what comes out of these houses is decades of accumulation, sorted rather than shovelled, and usually spread over more than one visit.",
      "The second job is the grounds. Boundaries here are hedges, planting and open verges rather than close-boarded fencing, and the plots are large enough that garden clearance is a load-based job in its own right rather than an afterthought to the house. Greenhouses, sheds, old fence runs and years of cut material all come off the same quote.",
      "The third is smaller and easy to miss in a village of this reputation: 14.5% of households live in purpose-built flats, concentrated above the two parades and around the station, including gated and older-residents' blocks. Those are quick, timed jobs — but they need the lift, the entryphone and the loading position agreed in advance, because there is nothing to improvise with on the day.",
    ],
    scenarios: [
      {
        title: "A large house cleared over several visits",
        body: "Rooms, basement, garage and outbuildings emptied in a planned sequence before a sale or after probate, with papers, photographs and anything the family wants kept set aside first. Loads and order agreed from photographs, disposal confirmed in writing at the end.",
      },
      {
        title: "Grounds brought back under control",
        body: "Prunings and cut material, a shed or greenhouse dismantled, old fencing and the pile at the bottom of the plot. Tell us if there is glass, concrete or hardcore in it — those change the weight far more than the volume.",
      },
      {
        title: "A flat in a gated block near the station",
        body: "Furniture, white goods and leftovers carried down to a vehicle standing where the management agreed in advance, with communal areas left as we found them. Booked to your date and to the block's access window.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Virginia Water",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that plans the access before the day, prices by the load rather than by the hour, and confirms the disposal in writing.`,
    points: areaProofPoints(
      `Virginia Water, Trumps Green and the Stroude Road side are part of our regular round from ${business.baseArea}, so a large house can be booked as a planned sequence of visits rather than squeezed into one.`,
    ),
    image: img.bulkBags,
  },
  serviceLinks: {
    intro:
      "All eight services run in Virginia Water at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Virginia Water rubbish clearance — frequently asked questions",
    intro: "Answers for the village, Wentworth, Trumps Green, St Ann's and the Stroude Road side. Anything not covered here, send photos and ask.",
    items: [
      {
        question: "How much does rubbish removal cost in Virginia Water?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A flat above the parade is often a quarter or half load; a large house with a basement is usually several loads across more than one visit.`,
      },
      {
        question: "Can you work on the Wentworth Estate's private roads?",
        answer: "Yes. The roads there are private and maintained by the Wentworth Estate Roads Committee, so we keep the vehicle clear of residents, cyclists and buggies and work to whatever arrangements apply on your road. Tell us the address when you send photos and we plan it before the day.",
      },
      {
        question: "Do we need permission from the estate or the council before you clear?",
        answer: "We are not planning agents and we do not seek consents on anyone's behalf — clearing the contents of a property is not building work. If your road, covenant or managing agent sets rules about vehicles or access, check them and tell us, and we will book around them.",
      },
      {
        question: "Can you clear a basement as well as the house?",
        answer: "Yes, and here it matters — the village's own plan notes that some basements are larger than the ground floor above them. Photograph the basement separately, including the stairs, because the carry is what changes the time rather than the volume.",
      },
      {
        question: "Will the 12 ft bridge on Trumps Green Road stop you?",
        answer: "No, but it decides the route and the vehicle. The neighbourhood plan records a 12 ft height limit on that railway bridge restricting larger vehicles, so if your address sits beyond it we plan around it rather than discover it.",
      },
      {
        question: "Do you clear gated developments like Virginia Park and St Ann's?",
        answer: "Yes. Tell us how a vehicle gets through the gate, who needs notice and whether there is an access window, and we book to it — we would rather wait for a slot than wait at a barrier.",
      },
      {
        question: "Can you clear the grounds of a large plot?",
        answer: "Yes — prunings, cut material, sheds, greenhouses and old fencing, taken by the load rather than the bag. Mention glass, concrete or hardcore when you send photos, because they change the weight far more than the volume.",
      },
      {
        question: "We are downsizing from a very large house — can you do it over more than one visit?",
        answer: "Yes, and for most houses here that is the sensible way to do it. We agree the order in advance — usually outbuildings and basement first, living rooms last — so the house stays usable while it empties.",
      },
      {
        question: "Do you clear flats above the parades and near the station?",
        answer: "Yes. More than one home in seven in this ward is a purpose-built flat, and several of those blocks are gated or for older residents, so we confirm the lift, the entryphone and where the vehicle stands before the date.",
      },
      {
        question: "Do you take mattresses, sofas and white goods?",
        answer: "Yes, all three, and they go into the load price rather than being charged item by item. Fridges and freezers are handled separately from general waste, so tell us if there are any.",
      },
      {
        question: "Do you clear rented properties at the end of a tenancy?",
        answer: "Yes — a fifth of households here rent privately, most through a landlord or letting agency. Give us the check-out date and the slot is booked to it.",
      },
      {
        question: "Could we book a council collection and save the difference?",
        answer: "For a couple of items standing on the drive, yes, and we will tell you so: the borough's bulky service takes a short, pre-booked list from outside the property and nothing else. Most of what we are asked to clear here fails at least one of those conditions — it is in a basement, a loft, an outbuilding or a garage, there is more of it than a list, and it has to be gone by a particular date. A load price covers the carrying as well as the disposal, and in a house this size the carrying is most of the work.",
      },
      {
        question: "How do I check your waste carrier registration?",
        answer: `Look up ${reg} on the Environment Agency's public register, and ${business.name} on Companies House under number ${business.companyNumber}. Both are public, and worth checking for anyone you let onto your property with a vehicle.`,
      },
      {
        question: "What happens to the contents once they leave the house?",
        answer: "Furniture and household goods in usable condition are separated for reuse before anything is tipped, and the rest goes to licensed transfer and recycling facilities where wood, metal, cardboard and garden waste are recovered. Fridges, freezers and mattresses are handled as their own waste streams. Every load is documented, so an executor, a trustee or an agent has a written record of where the contents of the house went.",
      },
    ],
  },
  nearby: {
    intro: "We cover the villages and towns around Virginia Water on the same terms and the same prices.",
  },
  cta: {
    heading: "Ready to clear your Virginia Water property?",
    subheading: "Send photos, get a price.",
    body: `A large house before a sale, a basement and garage on a downsize, grounds that have got away or a flat near the station — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
