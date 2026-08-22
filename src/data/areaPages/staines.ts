/**
 * /service-areas/staines — content. Every local claim traces to research/staines.md
 * (Census 2021 via Nomis for the Staines, Staines South and Riverside & Laleham wards;
 * Spelthorne Authority Monitoring Report 2025; Spelthorne bulky-waste and fly-tipping pages;
 * Surrey County Council CRC, van-permit and parking-review documents).
 *
 * Do not add: a distance or drive time from the base (not verified), a claim that the High
 * Street barriers are installed or the bollards working, Surrey CRC DIY charge rates, Eden
 * Grove as 489 units, the 3,282-home masterplan as adopted, Hanworth Road (that is Sunbury),
 * "affluent"/"leafy" framing, or any handling of flood-contaminated or hazardous waste.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const staines: AreaPageData = {
  slug: "staines",
  meta: {
    title: `Rubbish Removal Staines-upon-Thames | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Staines-upon-Thames from ${fromPriceText} a load — flats, end-of-tenancy, offices and house clearance across the town centre, Staines South and Laleham. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Staines-upon-Thames — town-centre and London Road flats, offices on The Causeway, family homes in Staines South and long-held houses in Laleham. Licensed carrier, priced by the load with loading and disposal included.`,
    image: img.mattressBoxes, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why is Staines three different clearance markets?",
    capsule:
      "The Staines ward is 47% flats and 35.4% privately rented — roughly double the Spelthorne average — while Riverside and Laleham is 80.4% owner-occupied (Census 2021). The same town produces very different jobs street by street.",
    paragraphs: [
      "In the centre and along the London Road corridor, most clearances are flats: purpose-built blocks, apartments in converted office buildings on Church Street, Market Square and London Road, and new schemes at Eden Grove and the old telephone exchange on Elmsleigh Road. The customers are usually landlords, letting agents and block managers, and the constraint is rarely the volume — it is the lift, the loading bay and the hours.",
      "South of the railway, Staines South is a suburb of 1930s to 1960s semi-detached houses — 53.4% of its homes — where the work is garages, lofts, sheds and pre-extension clear-outs. Along the river, Riverside and Laleham is older and settled: 43.1% of households own outright and 22.6% of residents are 65 or over, so whole-house clearances after a downsizing move or a bereavement are the norm.",
      `Then there is the commercial side — Spelthorne's principal retail centre, two designated employment areas and the office parks on The Causeway towards M25 Junction 13. Everything is priced from the same table, from ${fromPriceText} a quarter load, and quoted from photos.`,
    ],
    image: img.tenancyWorkerAi, // <!-- AI ACCEPTABLE -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Staines?",
    capsule: `${costSentence} A flat on the fourth floor and a house with a garage are priced the same way — by how much comes out, not by how far it is carried.`,
    note: "Spelthorne's bulky collection charges £90 for up to five items and £125 for up to eight, left outside the home. It will not take kitchen cabinets, baths, windows, rubble, garden waste or fixtures and fittings — the things a real clearance is mostly made of.",
  },
  services: {
    heading: "Clearance services in Staines",
    capsule:
      "Flats, tenancies and offices lead here — the town centre ward is nearly half flats and Spelthorne's biggest commercial concentration is on the doorstep. House and garden work is real but concentrated in Laleham and Staines South.",
    items: [
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "Purpose-built blocks, converted office buildings and new apartments off London Road and Elmsleigh Road — lift access, concierge sign-in and a booked loading bay.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "primary",
        line: "More than a third of Staines ward households rent privately, so agents and landlords are our steadiest customers here — furniture, white goods and everything left behind, cleared between check-out and check-in.",
      },
      {
        slug: "office-clearance",
        emphasis: "primary",
        line: "Watermans Business Park, Lotus Park and Causeway Park near M25 Junction 13, plus older London Road blocks emptied before they are converted into flats.",
      },
      {
        slug: "house-clearance",
        emphasis: "secondary",
        line: "Long-held houses in Laleham and the riverside streets off Laleham Road and Thames Side, cleared for a sale or by executors, with lofts, garages and garden buildings included.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "secondary",
        line: "Elmsleigh Centre, Two Rivers Retail Park and High Street units — refits and closures, worked around the pedestrian zone's loading window.",
      },
      {
        slug: "wait-and-load",
        emphasis: "secondary",
        line: "The realistic method in the centre: we arrive inside the permitted loading hours, load while you are there and go, rather than leaving a vehicle standing.",
      },
      {
        slug: "property-clearance",
        emphasis: "supporting",
        line: "Whole buildings emptied before a conversion or refurbishment — the kitchens, bathroom units and flooring the council's bulky service excludes.",
      },
      {
        slug: "garden-clearance",
        emphasis: "supporting",
        line: "Sheds, fencing, turf and thick branches from Staines South and Laleham gardens — none of which fit the borough's £80-a-year brown bin.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Staines",
    intro: "Photos in, a fixed price back, then a slot that fits the building's access hours.",
    accessNote:
      "Staines access note: if the property is on or just off the High Street, tell us — vehicles cannot load there between 9:30am and 5pm Monday to Saturday, so we book early, late or Sunday. For flats, tell us the floor, the lift and whether a loading bay must be reserved; on Moormede, Prospect Place or London Road, tell us about permit bays.",
  },
  access: {
    heading: "Collection access in Staines",
    capsule:
      "Staines has the tightest town-centre loading rules on our patch. Tell us the address and the restriction and we build the visit around it, rather than discovering it on the day.",
    points: [
      {
        icon: "clock",
        title: "The High Street loading window",
        body: "High Street between Thames Street and South Street is a pedestrian zone: no waiting at any time and no loading from 9:30am to 5pm Monday to Saturday, with deliveries permitted 5pm to 9:30am and all day Sunday. Shops, cafés and flats above them are cleared early, in the evening or on a Sunday.",
      },
      {
        icon: "building-2",
        title: "Flats, lifts and concierge",
        body: "In the newer blocks off London Road and Elmsleigh Road the building sets the rules — sign-in, a service lift, a bay to reserve. Send us the floor and the building's instructions with the photos and the visit is booked to match.",
      },
      {
        icon: "map-pin",
        title: "Permit-holder bays",
        body: "The Moormede Estate on Waters Drive and the Prospect Place zone are permit-holder bays, and further controls have been proposed outside 111–145 London Road. A clearance vehicle cannot use a resident permit, so we plan a short, legal stop instead.",
      },
      {
        icon: "truck",
        title: "Narrow streets in the conservation area",
        body: "Church Street runs narrow past the churchyard and is described in the council's own appraisal as marred by parking, while Bridge Street and Wraysbury Road carry constant traffic to Staines Bridge. Period properties there usually suit a smaller vehicle and a wait-and-load.",
      },
      {
        icon: "clipboard-check",
        title: "Charlton Lane and the van permit",
        body: "Shepperton's recycling centre on Charlton Lane takes DIY and construction waste, but vans, pickups and trailers need a Surrey permit — £10 a year, one per household, twelve visits, Surrey address required — and no business waste is accepted at all. Free DIY waste is capped at two 50-litre bags or one item per visit.",
      },
      {
        icon: "shield-check",
        title: "Spelthorne's duty-of-care advice",
        body: `The council tells householders to check the public register that a carrier is licensed, take the carrier's full details, photograph the licence and keep a waste transfer note. Our registration is ${reg} — check it before we load anything.`,
      },
    ],
  },
  property: {
    heading: "What are we clearing in Staines?",
    capsule:
      "Almost half the homes in the Staines ward are flats, while Staines South is 53.4% semi-detached and Riverside and Laleham 62% detached or semi (Census 2021). The property decides the job far more than the postcode does.",
    paragraphs: [
      "Flats in the centre split between older converted buildings — the 1880s Town Hall, former offices on Church Street and Market Square — where access is stairs and a narrow front door, and modern blocks where everything moves through a service lift. A one-bedroom flat is usually a quarter load; a fully furnished two-bedroom flat with a store cupboard is often half.",
      "The suburban belt is mid-century family housing: garages that have not been emptied in thirty years, lofts stacked to the hatch, sheds and old fencing at the end of the garden. Many of these clearances happen before an extension or a sale rather than at a move.",
      "Along the river and in Laleham, homes have been in the same hands for decades — over four in ten households there own outright. The council also records this stretch as the part of the borough worst affected by Thames flooding, so damaged contents and post-refurbishment waste turn up here in a way they do not elsewhere in the town.",
    ],
    scenarios: [
      {
        title: "A London Road flat between tenancies",
        body: "An agent has a check-out on Friday and a new tenant on Monday. Photos of each room fix the price, the building's loading bay is reserved for the morning, and the flat is emptied through the service lift so the clean can start the same afternoon.",
      },
      {
        title: "An office floor before conversion",
        body: "A block on London Road is due to become apartments and the departing tenant leaves desks, chairs, pedestals and cabling. The clearance runs by the load over an agreed day, with the lift booked and the building's out-of-hours access arranged in advance.",
      },
      {
        title: "A Laleham house after a bereavement",
        body: "An executor needs a family home emptied before it goes on the market — rooms, loft, garage and a shed at the end of the garden. Papers, photographs and anything the family wants to keep are set aside first, and the clearance is confirmed in writing when it is finished.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Staines",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that knows Staines has three different sets of rules — the pedestrian zone, the permit bays and Surrey's van-permit recycling centres — and quotes with all three in mind.`,
    points: areaProofPoints(
      `${business.baseArea} sits just across the river from Staines by way of Horton and Wraysbury, so Staines, Laleham and Egham Hythe are all part of our regular working area.`,
    ),
    image: img.loadingBay,
  },
  serviceLinks: {
    intro: "All eight services run in Staines-upon-Thames at the same published prices — domestic and commercial, single items to whole buildings.",
  },
  faq: {
    heading: "Staines rubbish clearance — frequently asked questions",
    intro: "Answers for the town centre, London Road, Staines South and Laleham. Anything not covered, send photos and ask.",
    items: [
      {
        question: "Do you cover Staines-upon-Thames and Laleham?",
        answer: `Yes — the town centre, London Road, Staines South, Laleham and the riverside streets, all in Spelthorne, Surrey. We reach them from ${business.baseArea} by way of Horton and Wraysbury, and Egham and Chertsey next door have their own pages.`,
      },
      {
        question: "How much does rubbish removal cost in Staines?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A one-bedroom flat is typically a quarter load; a three-bedroom house with a garage is usually two or more.`,
      },
      {
        question: "Can you clear a shop or a flat on the High Street?",
        answer: "Yes, but not during the day: the pedestrian zone bans loading between 9:30am and 5pm Monday to Saturday, with deliveries allowed from 5pm to 9:30am and all day Sunday. We book those jobs early in the morning, in the evening, or on a Sunday, and carry from the nearest permitted point if necessary.",
      },
      {
        question: "Is Spelthorne's bulky collection cheaper than a clearance?",
        answer: "For up to eight standard items left outside the home it is a reasonable option at £90 for five or £125 for eight, and it will take broken sofas, beds and standard fridges. It excludes kitchen cabinets, baths, windows, rubble, garden waste and fixtures and fittings, so a refit or a full clearance falls outside it entirely.",
      },
      {
        question: "Can I take my own waste to the recycling centre at Charlton Lane?",
        answer: "You can in a car, but a van, pickup or trailer needs a Surrey permit — £10 a year, one per household, twelve visits, and proof of a Surrey address. Free DIY waste is limited to two 50-litre bags or one item per visit, and business waste is not accepted there at all.",
      },
      {
        question: "What do you need to know about a flat clearance?",
        answer: "The floor, whether there is a lift and how big it is, where the vehicle can stand, and whether the building needs a loading bay booked or a concierge sign-in. For an end-of-tenancy job, tell us what stays — landlord furniture, white goods, carpets — and we work to an inventory.",
      },
      {
        question: "Do you clear offices on The Causeway and London Road?",
        answer: "Yes — desks, chairs, pedestals, racking, cabling and IT waste from the Causeway office parks and the older London Road blocks, including buildings being emptied before conversion to flats. We can work outside office hours where the building allows it.",
      },
      {
        question: "Can you help after flood damage in the riverside streets?",
        answer: "We remove sound but unwanted furniture, carpets, white goods and general household items from properties that have been affected, as part of a normal clearance. We are not a flood-remediation contractor and do not take contaminated or hazardous material, so anything of that kind needs a specialist.",
      },
      {
        question: "How do I check your waste carrier licence?",
        answer: `Spelthorne's own fly-tipping guidance is to check the public register, take the carrier's details and keep a waste transfer note. Search ${reg} on the Environment Agency register and you will find ${business.name} as an upper-tier carrier; we provide a transfer note for every job.`,
      },
      {
        question: "Where does Staines waste go once you have collected it?",
        answer: "To licensed transfer and recycling facilities, with reusable furniture and recyclable material separated first. Because the load is documented to a registered carrier, the legal responsibility does not stay with you once we have taken it.",
      },
      {
        question: "How quickly can you get to a Staines property?",
        answer: `${business.sameDayLine} ${business.openingHoursDisplay}, so an early start before a tenancy check-out or a shop opening is usually straightforward.`,
      },
    ],
  },
  nearby: {
    intro: "Egham is straight over Staines Bridge, Chertsey a short way down the Thames and Datchet upstream on the Berkshire bank — each has its own page and its own council rules.",
  },
  cta: {
    heading: "Ready to clear your Staines property?",
    subheading: "Send photos, get a price.",
    body: `A flat between tenants, an office floor, a High Street unit or a family house in Laleham — send photos and we will price it before you book. ${business.openingHoursShort}.`,
  },
};
