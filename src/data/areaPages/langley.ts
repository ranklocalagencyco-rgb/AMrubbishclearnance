/**
 * /service-areas/langley — content. Every local claim traces to research/langley.md
 * (Census 2021 via Nomis for the Langley Kedermister, Langley St Mary's and Foxborough wards;
 * Slough Borough Council bulky-waste, garden-waste, Chalvey HWRC, waste transfer station,
 * parking-permit and fly-tipping enforcement pages; Slough Observer on Langley High Street).
 *
 * Do not add: a distance or drive time from the base (not verified), a ward-level 65+ share
 * (TS007A is not published for 2022 wards), any flood claim (nothing verified for Langley),
 * the £75/£125/£250 permit prices (press only), the CP4/CP5 zones as if in force, HMO
 * licensing as if in force (the borough scheme ended 30 June 2024 and the replacement is
 * only proposed), Kedermister Library or almshouse history (tourism filler), or
 * "leafy"/"sought-after"/"village" framing.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const langley: AreaPageData = {
  slug: "langley",
  meta: {
    title: `Rubbish Removal Langley | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Langley from ${fromPriceText} a load — flats, end-of-tenancy, terraced houses and business units across Foxborough, Kedermister and St Mary's. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Langley — flats off Foxborough, terraced streets around Kedermister, semis in St Mary's and business units on Parlaunt Road and Station Road. Licensed carrier, priced by the load with loading and disposal included.`,
    image: img.loadedCardboardVehicle, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why is a Langley clearance so hard to do yourself?",
    capsule:
      "Chalvey recycling centre has a 1.7-metre entrance barrier and does not admit vans or pickups at all, and Slough's bulky collection starts at a £54 minimum for items left at the kerb. In a suburb that is mostly terraces and flats, that leaves very little room to do it yourself.",
    paragraphs: [
      "Langley is three different jobs inside one suburb. Foxborough is 48% purpose-built flats and 44% socially rented; Langley Kedermister is 36.3% terraced with a mixed, largely Right-to-Buy tenure; Langley St Mary's is 36.8% semi-detached and 60.7% owner-occupied (Census 2021). The load size, the access and the customer change from one ward to the next.",
      "Slough is a unitary authority, so the same council collects the bins, runs Chalvey recycling centre and runs the waste transfer station. That makes the arithmetic unusually clear: a single bulky item is £54, five items are £95, and the council states plainly that it will not collect anything from inside your property.",
      `Everything we do here is priced from the same table, from ${fromPriceText} a quarter load, and quoted from photos before we arrive. Whether it is a flat between tenancies, a semi being emptied for a sale or a unit coming to the end of a short lease, the price is set by how much comes out.`,
    ],
    image: img.loadingWorkersAi, // <!-- AI ACCEPTABLE -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Langley?",
    capsule: `${costSentence} A second-floor flat and a semi with a garage are priced the same way — by how much comes out, not by how far it has to be carried.`,
    note: "Slough's bulky collection has a £54 minimum charge, then £19 per item to a maximum of five, or £29.70 each for up to two fridges or freezers. Everything must be left outside where your bin goes: the council does not collect any items from inside the property.",
  },
  services: {
    heading: "Clearance services in Langley",
    capsule:
      "Tenancies, flats and short legal stops lead here — the wards run 19% to 26% privately rented, Foxborough is nearly half flats, and most streets have no off-street parking to work from.",
    items: [
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "primary",
        line: "Private renting runs between 18.9% and 26.4% across the three Langley wards, so landlords and letting agents are our steadiest customers — furniture, white goods and everything left behind, cleared between check-out and check-in.",
      },
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "Foxborough is 48% purpose-built flats and Kedermister and St Mary's are both around a quarter — stairwells, bin stores and communal doors, with the vehicle kept on a short legal stop outside.",
      },
      {
        slug: "wait-and-load",
        emphasis: "primary",
        line: "On terraced streets with no driveway, and outside the High Street shops where the bay is for loading only, the practical answer is a booked slot: we arrive, load what you point at and go.",
      },
      {
        slug: "house-clearance",
        emphasis: "secondary",
        line: "Langley St Mary's is 60.7% owner-occupied and 35.1% of its households have two or more spare rooms — the semis, garages and lofts cleared before a sale or on behalf of an estate.",
      },
      {
        slug: "property-clearance",
        emphasis: "secondary",
        line: "Refurbishments in the ex-council stock produce old kitchen units, bathroom suites, carpets and underlay — none of it inside what the bulky collection will take.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "secondary",
        line: "Units, workshops and storage on Parlaunt Road, Station Road and the shops along the High Street — cleared out of hours where the loading bay is the only place to stand.",
      },
      {
        slug: "garden-clearance",
        emphasis: "supporting",
        line: "Terraced and semi-sized plots: sheds, fence panels, decking and turf, none of which a £55-a-year garden bin subscription will take.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "Langley's employment land is industrial rather than corporate, so office work here is usually a small suite inside a business park unit — desks, chairs, pedestals and cabling.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Langley",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bags.",
    accessNote:
      "Langley access note: tell us where the vehicle can legally stand. On the High Street the bays outside the shops are a loading bay with residents-only signs and no free parking, terraced streets rarely have a driveway, and a clearance vehicle cannot use a resident permit in any of Slough's 26 parking zones. For flats, send the floor, the lift and the entry arrangements with the photos.",
  },
  access: {
    heading: "Collection access in Langley",
    capsule:
      "Langley is the one area we cover where the local tip physically turns vans away. Tell us the address and the restriction, and the visit is built around it rather than discovered on the day.",
    points: [
      {
        icon: "truck",
        title: "Chalvey will not admit a van",
        body: "The entrance barrier at Chalvey Household Waste Recycling Centre is 1.7 metres (5ft 9in) and vans and pickup trucks are not permitted to use the site at all; trailers are capped at 1.5m long by 0.91m wide. Slough residents with a van are redirected to the waste transfer station instead, which is why a clearance here is not a hire-van weekend.",
      },
      {
        icon: "clipboard-check",
        title: "The transfer station alternative",
        body: "The waste transfer station opens Monday to Friday 9am to 4pm with last entry at 3:45pm, and Saturday 9am to noon with last entry at 11:45am — closed Sundays and bank holidays. A hi-vis vest, a hard hat and steel toe-capped boots are required on site, and open-toed footwear is prohibited.",
      },
      {
        icon: "map-pin",
        title: "The High Street bays are a loading bay",
        body: "There is no free parking outside the Langley High Street shops: the bays carry residents-only signs and the council describes them as a loading bay, with Harrow Market car park about five to six minutes' walk away. That is workable for a vehicle actively loading and useless for anything else, so shop and flat-above clearances are booked as short slots.",
      },
      {
        icon: "clock",
        title: "Resident parking zones",
        body: "Slough runs 26 resident parking zones lettered A to Z, and a clearance vehicle cannot use a resident's permit in any of them. Where a street is controlled we plan a short legal stop and carry, and Langley Leisure Centre car park — around 146 free bays — is the fallback for anything nearby.",
      },
      {
        icon: "building-2",
        title: "Flats, stairwells and bin stores",
        body: "Nearly half of Foxborough's homes are purpose-built flats, and around a quarter of Kedermister's and St Mary's are too. Send the floor, whether there is a lift, where the communal door is and whether a housing officer or block manager has to be told, and the visit is booked to match.",
      },
      {
        icon: "shield-check",
        title: "Slough's duty-of-care penalty",
        body: `Slough issues duty-of-care fixed penalties of £600, reduced to £400 if paid within 10 days, to householders whose waste was given to someone else and then fly-tipped — separate from the £1,000 fly-tipping penalty itself. Our upper-tier registration is ${reg}: check it on the public register before anything is loaded.`,
      },
    ],
  },
  property: {
    heading: "Which Langley homes are we clearing?",
    capsule:
      "Two of the three Langley wards are more than a third terraced, and the third is nearly half purpose-built flats (Census 2021). This is dense post-war suburbia, and the constraint is almost always the street rather than the size of the house.",
    paragraphs: [
      "Much of the stock exists because of two decisions: post-war estates at Langley and Britwell built to rehouse Londoners bombed out in the raids, and the Ford plant that built the first Transit here — more than 300,000 of them between 1965 and 1973 — demolished in 1990 and redeveloped for housing, offices and warehousing. What is left is terraces, semis and blocks, much of it council-built and since bought.",
      "Space is the dividing line. In Langley St Mary's, 35.1% of households have two or more spare rooms, so the clearances are garages, lofts and back bedrooms filled over decades. In Foxborough, 19.0% of households are overcrowded — there is nowhere to put anything, so items go when they stop being used rather than being stored.",
      "A one-bedroom flat is usually a quarter load; a furnished two-bedroom flat with a store cupboard is often half; a three-bedroom semi with a garage and a loft is normally two loads or more. Photographs of each room settle it before we book anything.",
    ],
    scenarios: [
      {
        title: "A Foxborough flat between tenancies",
        body: "An agent has a check-out on the Friday and a new tenant on the Monday. Photos of each room fix the price, the communal door and floor are confirmed in advance, and the flat is emptied through the stairwell so the clean can start the same afternoon.",
      },
      {
        title: "An ex-council terrace being refurbished",
        body: "A landlord strips out an old kitchen, a bathroom suite and the carpets before reletting. None of it falls inside the council's bulky collection, and at £3.20 a 25-litre bag for rubble at the tip it is priced by the load instead, cleared in one booked visit.",
      },
      {
        title: "A St Mary's semi before a sale",
        body: "An executor needs a family home emptied — rooms, loft, garage and a shed at the end of the garden. Papers, photographs and anything the family wants kept are set aside first, and the clearance is confirmed in writing when it is done.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Langley",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that knows why Langley clearances get stuck — a tip that turns vans away, a £54 minimum on the council collection and a loading bay instead of parking — and quotes with all three in mind.`,
    points: areaProofPoints(
      `Langley is on our side of Slough — ${business.baseArea} sits just south of the town, so Langley, Colnbrook and Poyle are part of our everyday working area.`,
    ),
    image: img.householdItems,
  },
  serviceLinks: {
    intro:
      "All eight services run in Langley at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Langley rubbish clearance — frequently asked questions",
    intro: "Answers for the High Street, Foxborough, Kedermister and St Mary's. Anything not covered, send photos and ask.",
    items: [
      {
        question: "Do you cover Langley and the rest of Slough?",
        answer: `Yes — Langley High Street, Foxborough, Kedermister, St Mary's, Station Road and Parlaunt Road, plus Colnbrook and Poyle alongside. ${business.baseArea} is just south of Slough, so Langley is part of our everyday working area.`,
      },
      {
        question: "How much does rubbish removal cost in Langley?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A one-bedroom flat is typically a quarter load; a three-bedroom semi with a garage is usually two or more.`,
      },
      {
        question: "Can I take a van-load to Chalvey recycling centre myself?",
        answer: "No — vans and pickup trucks are not permitted to use the site, and the entrance barrier is 1.7 metres (5ft 9in), with trailers capped at 1.5m by 0.91m. Slough residents with a van are directed to the waste transfer station instead, on weekday hours that end at 4pm.",
      },
      {
        question: "Is Slough's bulky waste collection cheaper than a clearance?",
        answer: "For a few standard items left at the kerb it can be: there is a £54 minimum charge, then £19 an item up to five items, or £29.70 each for up to two fridges or freezers. The council does not collect anything from inside your property, so anything that has to be carried out falls outside it.",
      },
      {
        question: "Where can you park to load on a Langley street?",
        answer: "Outside the High Street shops the bays are a loading bay with residents-only signs and no free parking, and a clearance vehicle cannot use a resident's permit in any of Slough's 26 zones. On terraced streets we book a short legal stop, load and go rather than standing about.",
      },
      {
        question: "Do you clear flats and blocks around Foxborough?",
        answer: "Yes — purpose-built blocks make up nearly half the homes in that ward, and stairwell clearances are routine for us. Tell us the floor, whether there is a lift and how the communal door works, and we plan the carry before we arrive.",
      },
      {
        question: "Can you clear a rental property between tenants?",
        answer: "Yes — that is one of the most common jobs we do in Langley, for landlords, letting agents and housing providers. Send photos or an inventory of what stays and what goes, and we work to it.",
      },
      {
        question: "Do you take kitchen units, bathroom suites and rubble?",
        answer: "Yes, all of it, priced by the load like everything else. At the tip rubble, hardcore and roof tiles are charged at £3.20 per 25-litre bag once you are past the free DIY allowance, which is why strip-outs are usually cheaper cleared in one go.",
      },
      {
        question: "Am I liable if someone fly-tips rubbish I paid to have taken away?",
        answer: `You can be: Slough issues duty-of-care fixed penalties of £600, reduced to £400 within 10 days, to people who handed waste to someone who then fly-tipped it. Ask any carrier for their registration number — ours is ${reg} and it is on the public register.`,
      },
      {
        question: "Do you clear business units on Parlaunt Road or at Langley Business Centre?",
        answer: "Yes — units, workshops, storage and small shops, domestic and commercial alike. End-of-lease strip-outs are booked around the site's own access hours and security arrangements.",
      },
      {
        question: "Is a garden bin subscription cheaper than a garden clearance?",
        answer: "They are different jobs: Slough's garden waste service is £55 a year for 25 fortnightly collections, plus £52 for the bin if you do not already have one. That is for weekly trimmings — a shed, a fence run, decking or turf will not go in it.",
      },
      {
        question: "How soon can you collect in Langley?",
        answer: `${business.openingHoursShort} and we book by the load rather than by a rigid slot. ${business.sameDayLine}`,
      },
    ],
  },
  nearby: {
    intro: "We cover the whole Slough corridor and the towns either side of it.",
  },
  cta: {
    heading: "Ready to clear your Langley property?",
    subheading: "Send photos, get a price.",
    body: `A flat between tenants, a terrace being refurbished, a semi before sale or a unit at the end of its lease — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
