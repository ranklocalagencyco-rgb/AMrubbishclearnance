import type { ServicePageData } from "./types";
import { img } from "./images";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText, fromWeightText, mattressPrice, sofaPrice, extraLabourPrice } from "../pricing";

export const flatClearance: ServicePageData = {
  slug: "flat-clearance",
  meta: {
    title: `Flat Clearance Windsor from ${fromPriceText}`,
    description: `Flat clearance in Windsor and Berkshire from ${fromPriceText} a quarter load. Apartments and maisonettes cleared by a licensed carrier — stairs and lifts handled.`,
  },
  hero: {
    eyebrow: "Flat clearance · Apartments and maisonettes",
    heading: "Flat Clearance Windsor",
    lead: "Flats, apartments and maisonettes cleared across Windsor, Berkshire and around 30 miles beyond by a licensed, insured local team who are used to stairs, lifts, shared entrances and tight parking. Carrying and loading are included in every load price, with any extra labour charged only at the published rate.",
    priceAnchor: "Free quotes, fixed before we start",
    image: img.mixedHouseholdPile,
  },
  need: {
    heading: "When do you need a flat clearance?",
    capsule:
      "Flat clearance is booked when an apartment changes hands: a tenant moving out, a landlord re-letting, an executor settling an estate or an owner selling. It is usually a smaller load than a house, but stairs, lifts, parking and building rules make the logistics the important part.",
    paragraphs: [
      "Most flats clear in a quarter to a half load: a bed and mattress, a sofa, a wardrobe, a few bags and the contents of the kitchen cupboards. Studio and one-bedroom flats between tenants are the most common job, and many are done in under an hour once we are parked.",
      "The planning is about access. We ask which floor the flat is on, whether there is a lift and how big it is, where the vehicle can stop and for how long, and whether the building manager or concierge needs notice. With those answers the day runs smoothly and the communal areas are left as we found them.",
      "If the flat belonged to someone who has died, or it is being cleared by an executor or agent who lives elsewhere, we work from keys and send photos when it is empty.",
    ],
    image: img.flatInterior,
  },
  pricing: {
    heading: "How much does flat clearance cost?",
    capsule:
      "Every flat is quoted individually, from photos on WhatsApp or a free look round. The figure covers carrying — however many floors — loading, transport and licensed disposal, and it is fixed in writing before we start.",
    variant: "standard",
    typical:
      "Most flats come out in a quarter to a half load: a bed, a sofa, a wardrobe, a few bags and the kitchen cupboards. Tell us the floor, the lift and the parking and we can usually price it from photos alone.",
    note: "Carrying from upper floors is part of the price we quote, not an extra added on the day. If access is genuinely difficult we say so in the quote, before you book.",
  },
  included: {
    heading: "What is included in a flat clearance?",
    intro: "Carrying from the flat to the vehicle is part of the price, however many floors are in between.",
    rows: [
      { item: "Beds and mattresses", details: `Frames dismantled where needed. Mattresses carry the itemised surcharge (${mattressPrice}).` },
      { item: "Sofas and armchairs", details: `Carried down stairs or through lifts. Sofas carry an itemised surcharge (${sofaPrice}), listed on our price list.` },
      { item: "Wardrobes and storage", details: "Flat-pack and solid furniture, dismantled to get through doorways and lifts." },
      { item: "Kitchen contents and appliances", details: "Microwaves, kettles, crockery and small appliances. Fridges carry a surcharge for licensed disposal." },
      { item: "Bagged rubbish and boxes", details: "Bin bags, boxes, books, clothing and general contents." },
      { item: "Balcony and storage-cupboard items", details: "Bikes, plants, furniture and the contents of any allocated storage locker." },
      { item: "Stairs, lifts and communal areas", details: "Carrying included. Communal halls and lifts protected where needed and left clean." },
      { item: "Photos on completion", details: "Dated photos of the cleared flat sent to the owner, agent or executor." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does a flat clearance work?",
    intro: "Tell us about the access and we plan the rest.",
    steps: [
      {
        title: "Send photos and the access details",
        body: "Photos of each room plus the floor, lift and parking situation are enough for a fixed price. Tell us if the building manager needs notice.",
      },
      {
        title: "We agree a price and a slot",
        body: `We confirm the load size, any surcharges and the time, working around parking restrictions and building hours. ${business.openingHoursShort}.`,
      },
      {
        title: "We carry, load and leave it clear",
        body: "The team carries everything down, loads the vehicle, checks the communal areas and sends photos when the flat is empty.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro: "Real photographs from our own flat clearances will be shown here as customers agree to share them. We never use stock or AI imagery in this section.",
    pair: null,
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "for a flat clearance?",
    capsule: `Flats come with neighbours, managing agents and shared spaces, so you need a team that is insured and accountable. Our registration ${reg} is on the Environment Agency public register, we are insured for work inside apartment buildings, and our vehicles are ULEZ and Euro 6 compliant for town-centre blocks.`,
    points: standardProofPoints,
    dutyOfCare: false,
    image: img.parkingAccess,
  },
  areas: {
    heading: "Flat clearance across Windsor and Berkshire",
    intro: `Based in ${business.baseArea} beside Windsor, we clear flats in town centres and riverside developments across Berkshire, South Buckinghamshire and North Surrey, including:`,
    links: areaLinks(["staines", "maidenhead", "egham"]),
  },
  faq: {
    heading: "Flat clearance questions",
    intro: "The practical questions about clearing apartments, answered.",
    items: [
      {
        question: "How much does flat clearance cost?",
        answer:
          "We quote each flat individually rather than working from a fixed price, because the contents, the floor and the access all change the job. Send photos on WhatsApp or ask for a free look round and you get one figure in writing, covering carrying, loading, transport and licensed disposal. Most flats come out in a quarter to a half load.",
      },
      {
        question: "Do you charge extra for stairs?",
        answer: `There is no separate stairs charge: the carry is one of the things we look at when we quote, so a third-floor flat with no lift is priced for what it is rather than surcharged on the day. If a job runs past the time we allowed, extra labour is ${extraLabourPrice}, and we agree that with you before carrying on.`,
        confirm: true,
      },
      {
        question: "What if there is no parking outside the building?",
        answer: "Tell us when you book and we will plan around it, whether that means a loading bay, a visitor space, a permit from the building manager or an early slot before restrictions start. Most blocks have a workable option once we know the layout.",
      },
      {
        question: "Do you use the lift, and do you need to speak to building management?",
        answer: "Yes, we use the lift where there is one and protect it if the managing agent asks. Let us know if the concierge or management company needs notice or a copy of our insurance, and we will provide it before the day.",
      },
      {
        question: "Do you take mattresses and sofas?",
        answer: `Yes, both are taken. Each carries an itemised surcharge — mattresses ${mattressPrice}, sofas ${sofaPrice} — and it is included in the figure we quote you, so nothing is added on the day. The full list is on our price list.`,
      },
      {
        question: "Can you clear a small amount from a flat?",
        answer: `Yes. A studio or one-bedroom flat — a bed, a sofa and a few bags — is usually a quarter load, up to ${fromWeightText}, and a quarter load is our minimum. Send a photo of what is going and we will price it.`,
      },
      {
        question: "Will you leave the communal areas clean?",
        answer: "Yes, we check the hallway, stairs and lift before we leave and sweep up anything we have dropped. If the managing agent has rules about protecting floors or lift interiors, tell us and we will follow them.",
      },
      {
        question: "How quickly can you clear a flat between tenants?",
        answer: `We are open seven days a week from 6am, and most flat clearances are booked within days of receiving photos. ${business.sameDayLine}`,
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "end-of-tenancy-clearance", anchor: "End of tenancy clearance for landlords and agents", blurb: "Left-behind furniture and rubbish removed before the next check-in." },
      { slug: "house-clearance", anchor: "House clearance for whole homes", blurb: "Full and part house clearances, including probate." },
      { slug: "wait-and-load", anchor: "Wait and load where a skip cannot go", blurb: "Ideal for blocks with no space for a skip: we load and leave." },
    ],
  },
  cta: {
    heading: "Flat to clear?",
    subheading: "Send photos, get a price",
    body: "Photos plus the floor and parking details are enough for a fixed quote. We clear flats across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
