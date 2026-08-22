/**
 * /service-areas/beaconsfield — content. Every local claim traces to research/beaconsfield.md
 * (Census 2021 Beaconsfield ward E05013129; Beaconsfield Neighbourhood Plan submission draft
 * 2023 — evidence only, the plan failed at referendum in 2024 and is never called adopted;
 * Old Town Conservation Area appraisal 2008; Buckinghamshire Council waste and parking pages).
 *
 * Do not add: drive times or a mileage figure (route-aggregator only), flood risk, a business
 * park or industrial estate (none verified), named retirement schemes or blocks, the Horseshoe
 * Crescent permit zone as implemented, a bulky-collection lead time, which tips we use.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const beaconsfield: AreaPageData = {
  slug: "beaconsfield",
  meta: {
    title: `Rubbish Removal Beaconsfield | House and Property Clearance`,
    description: `Rubbish removal in Beaconsfield, Old Town, New Town and Holtspur from ${fromPriceText} a load. Licensed house, probate and property clearance — we carry from inside, unlike the council's kerbside service.`,
  },
  hero: {
    lead: `Licensed rubbish removal for Beaconsfield's Old Town, New Town, Holtspur and Wilton Park — whole-house and probate clearances, renovation strip-outs and garden waste, priced by the load with loading and disposal included. Based in ${business.baseArea}, just off the M4 side of the M25.`,
    image: img.booksRoom, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why is house clearance the main job in Beaconsfield?",
    capsule:
      "47.1% of Beaconsfield ward households live in a detached house — about double the England share — and 38.3% own outright (Census 2021). Clearances here are usually long-held family homes with a garage, a loft and a garden to empty.",
    paragraphs: [
      "Beaconsfield is a town of three parts, and each produces a different kind of clearance. The Old Town, around the A40 crossroads, is a conservation area with 129 listings along London End, Wycombe End, Windsor End and Aylesbury End, where houses form continuous rows reached through coaching entrances and rear yards. The New Town grew around the station, with shops along Penn Road and Station Road and flats on the floors above. Holtspur, to the west, expanded after the Second World War and is where most renovation work on post-war homes happens.",
      "Between them sit the large-plot areas — Gregories and Burkes Road, Penn Road and Ledborough Lane, The Seeleys — where homes are regularly extended or replaced, and each project starts with a strip-out. Add the Wilton Park development on the east side, consented for up to 350 homes with retirement housing planned in later phases, and the town has a steady flow of moves, downsizes and refits.",
      `All of it is priced from the same published table, from ${fromPriceText} for a quarter load. Send photos of the rooms, the garage and the garden and we will tell you how many loads a Beaconsfield clearance needs before you book.`,
    ],
    image: img.garageStorage, // <!-- REAL IMAGE PREFERRED -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Beaconsfield?",
    capsule: `${costSentence} Items carried down from a flat above a Penn Road shop or out through an Old Town yard are priced from the same table.`,
    note: "Buckinghamshire Council's bulky collection charges £65 for one to three items, £130 for four to six and £195 for seven to nine (the maximum), kerbside only — it will not enter the property, take items down steps, or collect kitchens, bathroom suites, building materials or garden waste. A load price covers all of that, with the labour included.",
  },
  services: {
    heading: "Clearance services in Beaconsfield",
    capsule:
      "Ranked by what Beaconsfield's housing actually produces: whole-house and probate clearances of detached homes first, renovation strip-outs second, and shops, offices and flats above the New Town parades behind them.",
    items: [
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "Executor, downsizing and pre-sale clearances of long-held detached houses in the Burkes Road, Ledborough Lane and Seeleys areas — with a dedicated Beaconsfield house clearance page.",
      },
      {
        slug: "property-clearance",
        emphasis: "primary",
        line: "Strip-outs before an extension or a plot rebuild, and the old kitchens, bathroom suites, carpets and fitted furniture from post-war Holtspur refits that the council's bulky service excludes.",
      },
      {
        slug: "garden-clearance",
        emphasis: "secondary",
        line: "Fencing, sheds and overgrowth from large mature plots and the long, narrow rear gardens behind the Old Town Ends — beyond the two-bag DIY allowance at the A40 recycling centre.",
      },
      {
        slug: "flat-clearance",
        emphasis: "secondary",
        line: "Flats above the shops on Penn Road and Station Road and in New Town blocks, where the only loading spot is on a congested shopping street.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "secondary",
        line: "Landlord and housing-association voids — 12.3% of ward households rent from a housing association, many of them in Holtspur.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "supporting",
        line: "Shop and café refits in the New Town and the small historic units of the Old Town, cleared outside trading hours.",
      },
      {
        slug: "wait-and-load",
        emphasis: "supporting",
        line: "For the Ends and the New Town spine, where kerbside space has no time limit and no turnover: we arrive, load and go in one visit.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "Small professional offices in the Old Town and along London End — Beaconsfield has no office park, so this is desk-and-filing-cabinet work, not floors.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Beaconsfield",
    intro: "Photos first, a fixed price second, then a date that suits you. Most Beaconsfield jobs are quoted without a visit.",
    accessNote:
      "Beaconsfield access note: for an Old Town property, tell us whether we load from the street or through a coaching entrance into a rear yard. For flats over the New Town shops, tell us the floor, the stairs and the nearest place a vehicle can stand. For large-plot homes, the gate width and whether items are in outbuildings.",
  },
  access: {
    heading: "Collection access in Beaconsfield",
    capsule:
      "The town's own planning evidence describes the Old Town as blighted by traffic and parking and the Penn Road–Station Road spine as congested. We plan where the vehicle stands before we arrive.",
    points: [
      {
        icon: "door-open",
        title: "Old Town frontages and yards",
        body: "Buildings on the four Ends form continuous rows broken by coaching entrances, with yards and end-on plots behind. If your access is through an archway or a rear yard, items are hand-carried to the vehicle — say so and we size the crew for it.",
      },
      {
        icon: "truck",
        title: "Kerbside with no turnover",
        body: "Market Place, London End, Wycombe End and much of Windsor End are given over to parking with no time limit, beside A40 traffic that queues when the M40 has problems. A wait-and-load visit, timed outside the busiest periods, is usually the answer.",
      },
      {
        icon: "building",
        title: "Flats above the New Town shops",
        body: "Penn Road and Station Road have homes on the upper floors of the shops and no private parking. Tell us about stairs, any rear service access and where we can load; we may suggest a time outside shopping hours.",
      },
      {
        icon: "house",
        title: "Large-plot driveways",
        body: "Homes in the Burkes Road, Ledborough Lane and Seeleys areas usually have drives. What matters is the gate width, a long carry from rear garden buildings, and whether a skip or contractor's vehicle is already on site.",
      },
      {
        icon: "map-pin",
        title: "The A40 recycling centre",
        body: "Beaconsfield Recycling Centre on London Road is free for Buckinghamshire residents, but vans and large trailers need a permit, free DIY waste is capped at two 50-litre bags a week (then £4.20 a bag), and it is busiest on weekend afternoons. That is why a whole kitchen or a run of fence panels comes to us.",
      },
      {
        icon: "clipboard-check",
        title: "Council duty-of-care advice",
        body: `Buckinghamshire Council tells residents to check their clearance company is an authorised carrier, to pay by card or bank transfer rather than cash, and warns of a £600 fixed penalty if your waste is fly-tipped. Our registration is ${reg}, and you get a receipt for every job.`,
      },
    ],
  },
  property: {
    heading: "What are we clearing in Beaconsfield?",
    capsule:
      "One in five residents of the ward is 65 or over and 11.9% are 75 or over (Census 2021). A large share of our Beaconsfield work is a family or an executor emptying a home that has been lived in for decades.",
    paragraphs: [
      "The detached houses that make up nearly half the ward's homes come with the storage to match: double garages, full lofts, summerhouses and sheds at the end of long gardens. When one is sold after a long occupancy, or when a couple move to something smaller, the clearance is measured in loads rather than items, and the sorting — keep, sell, donate, dispose — is part of the job.",
      "The Old Town is different work. Listed cottages and townhouses on the Ends and the workers' terraces of Lakes Lane have small frontages and awkward access, and the clearance has to leave the building's original fixtures exactly where they are. Behind the Ends, the backland closes at Malthouse Square, Horseshoe Crescent and Old Town Close are reached by footpaths and single roads.",
      "The New Town and Holtspur supply the turnover: flats over the Penn Road shops changing tenants, 1950s and 60s houses being modernised, housing-association voids, and new Wilton Park residents with a garage full of packaging and furniture that did not fit.",
    ],
    scenarios: [
      {
        title: "Probate clearance of a Seeleys house",
        body: "An executor is clearing a parent's five-bedroom detached house after forty years of ownership. Photos of each room, the loft and the garage fix the number of loads; paperwork, photographs and anything of value are set aside; the house is emptied over a planned day with a written note of what was removed.",
      },
      {
        title: "Old Town townhouse before sale",
        body: "A London End property has no drive and a rear yard reached through a coaching entrance. The clearance is planned as a wait-and-load: the vehicle stands for the loading only, furniture is hand-carried through the archway, and nothing fixed to the listed building is touched.",
      },
      {
        title: "Holtspur semi mid-renovation",
        body: "A family is modernising a 1950s house and needs the old kitchen units, a bathroom suite, carpets and a run of garden fencing gone — none of which the council's bulky service will take and more than the recycling centre's DIY allowance covers. It leaves in a single visit before the fitters arrive.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Beaconsfield",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that knows the difference between a London End yard, a Penn Road flat and a Burkes Road drive — and quotes accordingly, from photos.`,
    points: areaProofPoints(
      `Beaconsfield is well inside our working area from ${business.baseArea}, reached via the M25 and Junction 2 of the M40, so it is part of our regular round rather than an occasional trip.`,
    ),
    image: img.loadedBulky,
  },
  serviceLinks: {
    intro: "Every service runs in Beaconsfield at the same published prices. House clearance has its own Beaconsfield page; the others link to the main service pages.",
  },
  faq: {
    heading: "Beaconsfield rubbish clearance — frequently asked questions",
    intro: "Answers for the Old Town, the New Town, Holtspur and Wilton Park. Anything else, send photos and ask.",
    items: [
      {
        question: "Do you cover all of Beaconsfield, including Holtspur and Wilton Park?",
        answer: `Yes — the Old Town, the New Town, Holtspur and Wilton Park, plus the surrounding villages such as Knotty Green and Seer Green, from our ${business.baseArea} base on the Berkshire side of the M25. Gerrards Cross and Marlow each have their own page.`,
      },
      {
        question: "How much does rubbish removal cost in Beaconsfield?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), labour and disposal included, with no extra for carrying down from a flat or through a yard. A typical detached-house clearance is several loads, which is why we ask for photos first.`,
      },
      {
        question: "Should I book Buckinghamshire Council's bulky collection or a clearance company?",
        answer: "For up to nine items you can put at the kerb by 6am, the council's service is the cheaper option at £65 per three items. It will not enter the house, carry items down steps, or take kitchens, bathroom suites, building materials or garden waste, and flats must agree a collection point in advance — for anything beyond that, a licensed clearance does the lifting.",
      },
      {
        question: "Can I just take everything to the Beaconsfield recycling centre on the A40 myself?",
        answer: "You can for ordinary household loads — it is free for Buckinghamshire residents and needs no booking. A hired van or large trailer needs a permit for every visit, DIY waste beyond two 50-litre bags a week costs £4.20 a bag, tippers and tail-lifts are not allowed, and weekend afternoons are the busiest time.",
      },
      {
        question: "Can you clear an Old Town house where the only access is a coaching entrance or rear yard?",
        answer: "Yes — that is the normal arrangement on London End, Wycombe End, Windsor End and Aylesbury End, where buildings form continuous rows. We carry through the archway or yard by hand and keep the vehicle on the street only while it is being loaded.",
      },
      {
        question: "What about flats above the shops on Penn Road and Station Road?",
        answer: "We clear them regularly: tell us the floor, whether there is a rear staircase or service entrance, and where a vehicle can stand. Both roads are congested in the day, so we will usually suggest a start time outside peak shopping hours.",
      },
      {
        question: "Do you take the kitchens, bathroom suites and fence panels the council will not collect?",
        answer: "Yes — kitchen units, doors, flooring, bathroom suites, fencing and shed timber are all priced by the load. We do not handle asbestos or other hazardous construction waste, so tell us if a survey has flagged any.",
      },
      {
        question: "Will you remove fixtures from a listed building?",
        answer: "No. In the Old Town conservation area we clear contents and loose fittings only; anything forming part of the fabric of a listed building stays put unless you have consent and a contractor to remove it.",
      },
      {
        question: "How do I check you are a registered waste carrier?",
        answer: `Buckinghamshire Council's own advice is to check, pay electronically and keep a receipt — search ${reg} on the Environment Agency's public register and you will find ${business.name} as an upper-tier carrier. We accept card or bank transfer and issue a receipt for every job.`,
      },
      {
        question: "Where does the waste from a Beaconsfield clearance go?",
        answer: "To licensed waste and recycling facilities, with reusable furniture and recyclable material separated where possible. Because we are registered and accountable for every load, nothing from your clearance ends up in a lane — which is the £600 penalty the council warns householders about.",
      },
      {
        question: "How quickly can you clear a property in Beaconsfield?",
        answer: `${business.sameDayLine} ${business.openingHoursShort}, and a probate or pre-sale clearance can be booked for whichever day the executor or agent can give access.`,
      },
    ],
  },
  nearby: {
    intro: "Gerrards Cross is the next town along the A40 towards London and Marlow lies to the west on the Thames — both are covered on their own pages, as are the Berkshire towns south of the M40.",
  },
  cta: {
    heading: "Ready to clear your Beaconsfield property?",
    subheading: "Send photos, get a price.",
    body: `A detached house and its garage, a flat above the shops, a Holtspur refit or an Old Town yard — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
