/**
 * /service-areas/chertsey — content. Every local claim traces to research/chertsey.md
 * (Census 2021 via Nomis for the Chertsey Riverside, Chertsey St Ann's and Longcross, Lyne &
 * Chertsey South wards; Runnymede Borough Council bulky-waste and household-collection pages;
 * Surrey County Council's Lyne community recycling centre page; Runnymede Borough Council and
 * the River Thames Scheme on the Egham Hythe to Chertsey flood channel; borough inward-investment
 * material for Hillswood Business Park and Longcross Park).
 *
 * Chertsey, Staines, Egham and Virginia Water all sit under Surrey County Council for disposal,
 * so this page must NOT restate the county van-permit rules the way the Staines page does. Its
 * distinguishing facts are the Runnymede collection service, the charity-run bulky bands, Lyne
 * being closed on Thursdays and Fridays with no pedestrian access, and the flood channel.
 *
 * Do not add: a distance or drive time from the base (not verified), a ward-level 65+ share
 * (TS007A is not published for 2022 wards), Runnymede's garden-waste price (not verified), named
 * occupiers or studios at Hillswood or Longcross, any claim of a contract or relationship with
 * Runnymede Borough Council, Surrey County Council, the Surrey Reuse Network or a housing
 * provider, any handling of contaminated flood waste, hazardous waste or asbestos, any timing or
 * extent for the flood-channel works, or Thorpe Park / abbey / curfew-bell framing.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const chertsey: AreaPageData = {
  slug: "chertsey",
  meta: {
    title: `Rubbish Removal Chertsey | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Chertsey from ${fromPriceText} a load — flats, houses, voids, gardens and business units across Chertsey, Lyne and Longcross. Free quotes, open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Chertsey — flats and rentals in the riverside centre, terraces and family homes in St Ann's, detached houses out at Lyne and Longcross, and offices and units around Junction 11. Licensed carrier, priced by the load with loading and disposal included.`,
    image: img.clearedRoom, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why is clearing a Chertsey property more awkward than it should be?",
    capsule:
      "Two councils share the job here: Runnymede Borough Council collects your bins and Surrey County Council runs the recycling centre. Neither route takes bulky items off a normal collection round, and the site at Lyne is shut on Thursdays and Fridays.",
    paragraphs: [
      "Runnymede states it plainly: bulky items such as white goods or furniture cannot be collected through the household collection service. Instead the council points residents at a recycling centre, at the reuse-charity collection it works with, or at other licensed waste carriers. That is an unusually clean gap — in most boroughs a sofa is at least an option on the bin round, and in Chertsey it is not one at all.",
      "The charity collection is a genuine service and worth knowing about: £95 for one to five items, £125 for six to eight, a quote above that, with a £10 discount for people on income support or pension credit and everything left outside or in a garage on the morning. It works well for a handful of reusable pieces. It is not built for a house, a void or a strip-out, and the price does not change whether your five items are dining chairs or wardrobes.",
      `That leaves the recycling centre at Lyne Lane, five open days a week, no pedestrians, and vehicles bigger than a car needing a county permit. Everything we do is priced from the same table instead, from ${fromPriceText} a quarter load, quoted from photographs before we book anything in.`,
    ],
    image: img.loadingWorkersAi, // <!-- AI ACCEPTABLE -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Chertsey?",
    capsule: `${costSentence} A flat, a void or a garage is quoted as loads, not counted item by item.`,
    note: "Runnymede's bulky route is charged in bands — £95 for one to five items and £125 for six to eight, with anything above eight quoted separately — and it starts and ends at your front step or garage door. Once a job runs past a handful of pieces, or involves kitchen units, flooring or anything from inside the property, pricing by the load is usually both cheaper and simpler.",
  },
  services: {
    heading: "Clearance services in Chertsey",
    capsule:
      "Chertsey is really three places, and the work reflects that: a flat-heavy centre near the river, family houses in St Ann's and out at Lyne, and business space either side of Junction 11.",
    items: [
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "Chertsey Riverside is 39.7% purpose-built flats with 22.8% of households renting privately — blocks, stairs, shared bin stores and agents who need the keys back on a date.",
      },
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "Out at Lyne, Longcross and Chertsey South 47.1% of homes are detached and 54.3% of households have two or more spare rooms — whole houses cleared room by room, loft, garage and sheds included.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "primary",
        line: "Serviced offices and units around Hillswood Business Park and Longcross Park, just off M25 Junction 11 — cleared around access hours, loading doors and whatever the licence hand-back date is.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "secondary",
        line: "Furniture, white goods and everything a departing tenant left behind, cleared to a deadline so the inventory check and the deposit return are not the argument.",
      },
      {
        slug: "office-clearance",
        emphasis: "secondary",
        line: "Serviced space changes hands on short licences, so most office jobs here are a suite rather than a floor — desks, chairs, pedestals, screens and cabling out in one visit.",
      },
      {
        slug: "garden-clearance",
        emphasis: "secondary",
        line: "Large plots at Lyne, Longcross and around St Ann's Hill produce sheds, fence runs, turf and green waste — against a recycling centre you cannot walk into and that is closed two days a week.",
      },
      {
        slug: "property-clearance",
        emphasis: "supporting",
        line: "Refits and voids in St Ann's, where 15.9% of homes are council-owned, throw out kitchen units, bathroom suites, carpets and doors — none of which Runnymede's household collection will take.",
      },
      {
        slug: "wait-and-load",
        emphasis: "supporting",
        line: "For a part-load in the town centre: we pull up, you point, we load and go, and you pay for the space used rather than a fixed vehicle.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Chertsey",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bin bags.",
    accessNote:
      "Chertsey access note: tell us the floor, the door and whether there is anywhere to stop. A flat in the riverside centre with a shared entrance and a stair carry is a different job from a detached house at Lyne with a driveway, even when the volume is the same — and the difference is the loading, not the load.",
  },
  access: {
    heading: "Collection access in Chertsey",
    capsule:
      "Two councils, five open days at the tip and no pedestrian access. Send us the address and we plan the vehicle and the window before the day.",
    points: [
      {
        icon: "calendar-check",
        title: "Lyne is closed on Thursdays and Fridays",
        body: "The community recycling centre on Lyne Lane, KT16 0AR opens Monday to Wednesday 8am to 4pm and Saturday to Sunday 9am to 4pm — and nothing at all on Thursday or Friday. Christmas Eve and New Year's Eve close at 2pm, and the site is shut on Christmas Day, Boxing Day and New Year's Day. A midweek clear-out has to be planned around that.",
      },
      {
        icon: "close",
        title: "You cannot walk in",
        body: "Lyne does not allow pedestrian access — the site is vehicle-only, so carrying two bags up the lane is not an option. Vans, pickups and trailers can use it, but only with Surrey's vehicle waste permit, and the booking trial that once applied here has finished.",
      },
      {
        icon: "info",
        title: "Which council is which",
        body: "Runnymede Borough Council collects your bins; Surrey County Council disposes of the waste and runs the recycling centres. \"The council\" means two different organisations in Chertsey, with different rules and different prices, which is why the answers people get locally so often conflict.",
      },
      {
        icon: "pound-sterling",
        title: "What the bin round will not take",
        body: "Runnymede states that bulky items such as white goods or furniture cannot be collected through the household collection service, and directs residents to a recycling centre, the charity collection or other licensed waste carriers. Kitchen units, bathroom suites and flooring from a refit have no council collection route here at all.",
      },
      {
        icon: "building-2",
        title: "Business parks off Junction 11",
        body: "Hillswood Business Park sits beside St Peter's Hospital just off M25 Junction 11, and Longcross Park to the west holds consent for over 850,000 sq ft of office space alongside a film, television and data-centre cluster. Both work to their own access hours and gate arrangements, so commercial jobs are booked as timed visits with the site, not just with you.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, and you can check it on the public register before we load a thing. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "Which Chertsey homes are we clearing?",
    capsule:
      "One town, three housing markets: a centre that is nearly 40% flats, a St Ann's that is nearly a third terraced with the borough's highest council share, and a rural south that is 47.1% detached (Census 2021).",
    paragraphs: [
      "Chertsey Riverside is the flat market — 39.7% purpose-built flats, 22.8% private renting and 13.9% social renting. The clearances there are tenancy-shaped and block-shaped: two-bedroom flats emptied between lets, stair carries, shared entrances and a letting agent working to a date rather than a weekend.",
      "Chertsey St Ann's is the older family stock: 31.7% terraced, 29.4% semi-detached, 27.9% of households owning outright and 21.1% renting socially, of which 15.9% is council housing. That mix produces two very different jobs — long-held homes cleared for a sale or an estate, and voids and refurbishments where the kitchen, the bathroom and the carpets all come out before anyone moves back in.",
      "Longcross, Lyne and Chertsey South is the opposite end: 47.1% detached, 71.1% owned, 38.4% owned outright and 54.3% of households holding two or more spare rooms — the biggest under-occupied share in the borough's Chertsey wards. Those are whole-house clearances with a loft, a garage and outbuildings attached. Across the town, the River Thames Scheme's new channel between Egham Hythe and Chertsey is a live piece of construction; Runnymede Borough Council describes it as reducing flood risk for 11,000 homes and 1,600 businesses, and properties emptied ahead of works or repairs are ordinary clearance jobs.",
    ],
    scenarios: [
      {
        title: "A riverside flat cleared between tenancies",
        body: "An agent needs a two-bedroom flat emptied and swept before the check-in: sofa, beds, white goods and everything left in the cupboards. We agree a time slot, carry it down, and confirm the disposal in writing so the file is straight.",
      },
      {
        title: "A council void in St Ann's before it is relet",
        body: "Carpets, kitchen units, a bathroom suite and the contents left behind all come out together, priced by the load. None of it can go on the household collection round, and a five-item band would not touch it.",
      },
      {
        title: "A detached house at Lyne being sold by an estate",
        body: "An executor needs a family home emptied — rooms, loft, garage, shed and greenhouse. Papers, photographs and anything the family wants kept are set aside first, and the clearance is confirmed in writing when it is done.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Chertsey",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that will tell you which council does what, which days the tip is shut and where the £95 band stops being the cheaper option — before you book, not after.`,
    points: areaProofPoints(
      `We work the Thames towns from ${business.baseArea}, so Chertsey, Lyne and Longcross sit inside our regular round alongside Staines and Egham.`,
    ),
    image: img.householdItems,
  },
  serviceLinks: {
    intro:
      "All eight services run in Chertsey at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Chertsey rubbish clearance — frequently asked questions",
    intro: "Answers for the riverside centre, St Ann's, Lyne and Longcross. Anything not covered here, send photos and ask.",
    items: [
      {
        question: "Do you cover Chertsey, Lyne and Longcross?",
        answer: `Yes — the town centre and riverside, St Ann's, Lyne, Longcross and Chertsey South, all in the Borough of Runnymede. We work the Thames towns from ${business.baseArea}.`,
      },
      {
        question: "How much does rubbish removal cost in Chertsey?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) up to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal in the price. A one-bedroom flat is often a quarter or half load; a detached house with a loft and a garage is usually several.`,
      },
      {
        question: "When is the Lyne Lane recycling centre open?",
        answer: "Monday to Wednesday 8am to 4pm and Saturday to Sunday 9am to 4pm — it is closed all day Thursday and Friday. There is no pedestrian access either, so you need a vehicle, and a van, pickup or trailer needs Surrey's waste permit before it will be let in.",
      },
      {
        question: "Is Runnymede's bulky collection cheaper?",
        answer: "For a few reusable pieces it can be: the charity-run service is £95 for one to five items and £125 for six to eight, with a £10 discount on income support or pension credit. Above eight items it becomes a quote, and everything has to be outside or in a garage on the morning — so for a full room, a void or anything upstairs, a load price usually wins.",
      },
      {
        question: "Will the council take a sofa with my normal bin collection?",
        answer: "No. Runnymede states that bulky items such as white goods and furniture cannot be collected through the household collection service, and points residents to a recycling centre, the charity collection or other licensed waste carriers instead. We are the third of those, and our registration is published.",
      },
      {
        question: "Do you clear flats near the river and the station?",
        answer: "Yes — Chertsey Riverside is close to 40% purpose-built flats, so it is a large part of what we do here. Tell us the floor, whether there is a lift and where a vehicle can legally stop, and we bring the right number of hands to keep the visit short.",
      },
      {
        question: "Can you clear a rental or an empty council property?",
        answer: "Yes, for landlords, agents and anyone managing a property between occupants — contents out, floors clear, and written confirmation of where the waste went. We work to your date rather than the other way round.",
      },
      {
        question: "Do you clear offices and units around Junction 11?",
        answer: "Yes — serviced office suites, workshops and storage units around Hillswood Business Park and Longcross Park. Those sites run to their own access hours and gate arrangements, so we book the slot with the site as well as with you.",
      },
      {
        question: "Can you take kitchen units, a bathroom suite and rubble?",
        answer: "Yes, priced by the load with everything else in the property. This is the strongest reason to use a carrier in Chertsey: strip-out waste has no council collection route in Runnymede at all, and the recycling centre only takes it by vehicle, on five days a week.",
      },
      {
        question: "Can you clear a property before flood-scheme works or repairs?",
        answer: "We clear contents and strip-out waste — furniture, flooring, damaged units and general household items — so repairs or works can start. We do not handle contaminated or hazardous waste, and we will say so immediately if something falls outside what a waste carrier is allowed to take.",
      },
      {
        question: "Which council do I actually deal with in Chertsey?",
        answer: "Both, depending on the question. Runnymede Borough Council runs the collections and the bulky booking; Surrey County Council runs disposal and the recycling centre at Lyne, including the vehicle permits.",
      },
      {
        question: "How do I check you are a licensed waste carrier?",
        answer: `Search our upper-tier registration, ${reg}, on the Environment Agency's public register, and the company on Companies House. We would rather you checked before booking than took our word for it.`,
      },
    ],
  },
  nearby: {
    intro: "We cover the Surrey Thames towns either side of Chertsey.",
  },
  cta: {
    heading: "Ready to clear your Chertsey property?",
    subheading: "Send photos, get a price.",
    body: `A flat between tenants, a void before reletting, a family house at Lyne or a suite handed back off Junction 11 — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
