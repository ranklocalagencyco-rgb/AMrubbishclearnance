import type { ServicePageData } from "./types";
import { img } from "./images";
import { pairs } from "../gallery";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText, mattressPrice, fridgePrice, sofaPrice } from "../pricing";

export const endOfTenancyClearance: ServicePageData = {
  slug: "end-of-tenancy-clearance",
  meta: {
    title: "End of Tenancy Clearance Windsor",
    description: `End of tenancy clearance in Windsor and Berkshire from ${fromPriceText} a load. Furniture, white goods and anything left behind, cleared by a licensed carrier.`,
  },
  hero: {
    eyebrow: "End of tenancy clearance · Landlords, agents and tenants",
    heading: "End of Tenancy Clearance Windsor",
    lead: "Rental properties cleared between tenants across Windsor, Berkshire and around 30 miles beyond by a licensed, insured local team. We remove left-behind furniture, white goods and rubbish so the property is ready for the check-in inventory, and we work from keys held by your agent if you cannot be there.",
    priceAnchor: "Free quotes, fixed before we start",
    image: img.householdItems,
  },
  need: {
    heading: "When do you need an end of tenancy clearance?",
    capsule:
      "End of tenancy clearance is the removal of everything a departing tenant has left behind, so the property can be cleaned, inspected and re-let. Landlords and letting agents book it after check-out; tenants book it before check-out to avoid deductions from their deposit.",
    paragraphs: [
      "For landlords and agents, the usual picture is a flat or house handed back with a sofa, a bed, a broken fridge and a dozen bin bags still inside, with a new tenancy starting in a week. We clear the lot in one visit, take the keys from wherever your agent holds them, and send photos when the property is empty.",
      "For tenants, a clearance before check-out is often cheaper than the deduction for leaving things behind. Mattresses, wardrobes and the contents of a garage or shed are the items that most often end up on a check-out report.",
      "Part-furnished properties are common, so we confirm an inventory of what stays before anything is moved. If the tenancy agreement or the inventory lists an item, it stays unless you tell us otherwise.",
    ],
    image: img.tenancyWorkerAi,
  },
  pricing: {
    heading: "How much does end of tenancy clearance cost?",
    capsule:
      "Each property is quoted on what is actually left behind, from the check-out photos or a free look round. One fixed figure covers labour, loading, transport and licensed disposal, so it can go straight into the deposit deduction with a waste transfer note behind it.",
    variant: "standard",
    typical:
      "A left-behind flat is usually a quarter to a half load; a family house at the end of a tenancy is often more. Send the check-out photos and we will tell you before anyone commits to a figure.",
    note: "Agents managing several properties: send the photos from each check-out report and we will quote every one separately, in writing.",
  },
  included: {
    heading: "What is included in an end of tenancy clearance?",
    intro: "Everything the outgoing tenant left is carried out, loaded and disposed of, with the property left clear for the cleaners and the inventory clerk.",
    rows: [
      { item: "Left-behind furniture", details: "Beds, sofas, wardrobes, tables and chairs, dismantled where needed to get them out." },
      { item: "Mattresses", details: `Single, double, queen and king, with the itemised surcharge (${mattressPrice}).` },
      { item: "White goods", details: `Fridges, freezers, washing machines and cookers. Fridges and freezers carry a surcharge (${fridgePrice}) for licensed disposal.` },
      { item: "Bagged rubbish and food waste", details: "Bin bags, recycling left in the kitchen and the contents of cupboards and fridges." },
      { item: "Garage, shed and balcony items", details: "Bikes, tools, garden furniture and anything stored outside the main rooms." },
      { item: "Carpets and curtains", details: "Damaged or soiled carpets, underlay and soft furnishings the landlord is replacing." },
      { item: "Electricals", details: "Televisions, microwaves and small appliances, disposed of legally as electrical waste." },
      { item: "Photos on completion", details: "Dated photos of each cleared room sent to the landlord, agent or tenant." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does an end of tenancy clearance work?",
    intro: "Booked from the check-out report, done before the next check-in.",
    steps: [
      {
        title: "Send check-out photos",
        body: "Photos from the check-out inspection or from the tenant are enough for a fixed price. Tell us the date the property needs to be clear.",
      },
      {
        title: "We confirm the inventory and the keys",
        body: `We agree what stays, where the keys are and when we will be there. ${business.openingHoursShort}.`,
      },
      {
        title: "We clear, load and send photos",
        body: "The team removes everything on the list, leaves the rooms clear for the cleaners and sends dated photos when the job is done.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro:
      "Real photographs from one of our own clearances — the same room before and after dismantled units, flooring and refurbishment waste were removed, ready for the next tenant. We never use stock or AI imagery in this section.",
    pair: pairs.strippedRoom,
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "between tenancies?",
    capsule: `Landlords and agents need the property clear quickly, and they need to be sure the waste was disposed of legally. Our registration ${reg} is on the Environment Agency public register, we are insured for work inside rental properties, and we are open seven days a week for tight turnarounds.`,
    points: standardProofPoints,
    dutyOfCare: false,
    image: img.clearedRoom,
  },
  areas: {
    heading: "End of tenancy clearance across Windsor and Berkshire",
    intro: `Based in ${business.baseArea} beside Windsor, we clear rental properties across Berkshire, South Buckinghamshire and North Surrey, including:`,
    links: areaLinks(["staines", "egham", "maidenhead"]),
  },
  faq: {
    heading: "End of tenancy clearance questions",
    intro: "What landlords, letting agents and departing tenants ask us.",
    items: [
      {
        question: "How much does end of tenancy clearance cost?",
        answer: `It is quoted on what the outgoing tenant left, not from a fixed price, and the figure covers labour, loading, transport and licensed disposal. Itemised surcharges apply to mattresses (${mattressPrice}), fridges and freezers (${fridgePrice}) and sofas (${sofaPrice}), and they are included in the quote rather than added afterwards. Send the check-out photos and you will have a price the same day.`,
      },
      {
        question: "The tenant has left furniture behind. Can you just take it?",
        answer: "Goods left behind by a tenant still belong to the tenant, and under the Torts (Interference with Goods) Act 1977 a landlord should normally give notice before disposing of them. This is general information rather than legal advice, so check the position with your agent or solicitor; once you confirm the items can go, we clear them.",
      },
      {
        question: "How quickly can you clear a property between tenancies?",
        answer: `We are open seven days a week from 6am, and most clearances are booked within days of receiving photos. ${business.sameDayLine}`,
      },
      {
        question: "Do you clear part-furnished properties?",
        answer: "Yes, we work from the inventory and confirm what stays before anything is moved. Landlord-owned furniture, white goods and fittings are left exactly where they are.",
      },
      {
        question: "Can a letting agent book on the landlord's behalf?",
        answer: "Yes, most of our end of tenancy work is booked by agents, who send the check-out photos, hold the keys and receive the completion photos. Tell us who to invoice when you book.",
      },
      {
        question: "Do you take white goods and mattresses?",
        answer: `Yes, white goods and mattresses are the items most often left behind and both are taken. Mattresses are ${mattressPrice} and fridges or freezers ${fridgePrice} on top of the clearance price, because they need separate licensed disposal. Those figures are published, so they are in the quote from the start rather than added at the end.`,
      },
      {
        question: "Can you help with a deposit dispute?",
        answer: "We send dated photos of each room on completion and can confirm in writing what was removed and when, which landlords and tenants often use as evidence in deposit-scheme disputes. We cannot advise on the dispute itself, but the documentation is yours to use.",
        confirm: true,
      },
      {
        question: "Do I need to be at the property?",
        answer: "No, most clearances are done with keys held by the agent, a key safe or a neighbour. We confirm the inventory before we start and send photos when the property is clear.",
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "flat-clearance", anchor: "Flat clearance with stairs, lifts and parking planned", blurb: "Apartments and maisonettes cleared between lets." },
      { slug: "house-clearance", anchor: "House clearance for whole rental homes", blurb: "Full and part clearances of houses, including garages and gardens." },
      { slug: "property-clearance", anchor: "Property clearance for portfolios and agents", blurb: "Whole properties emptied for sale, refurbishment or re-letting." },
    ],
  },
  cta: {
    heading: "Tenant gone, property full?",
    subheading: "Send check-out photos, get a price",
    body: "The check-out photos are enough for a fixed quote. We clear rental properties across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
