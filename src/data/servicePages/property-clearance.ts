import type { ServicePageData } from "./types";
import { img } from "./images";
import { pairs } from "../gallery";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText } from "../pricing";

export const propertyClearance: ServicePageData = {
  slug: "property-clearance",
  meta: {
    title: `Property Clearance Windsor from ${fromPriceText}`,
    description: `Property clearance in Windsor and Berkshire from ${fromPriceText} a load. Whole properties emptied for executors, agents and landlords, lofts and garages included.`,
  },
  hero: {
    eyebrow: "Property clearance · Executors, solicitors, agents and landlords",
    heading: "Property Clearance Windsor",
    lead: "Whole properties emptied across Windsor, Berkshire and around 30 miles beyond by a licensed, insured local team: every room, the loft, the garage and the garden buildings, ready for sale, probate valuation or handover. We work from keys held by solicitors and agents, set valuables aside and confirm in writing when the property is clear.",
    priceAnchor: "Free quotes, fixed before we start",
    image: img.clutteredRoom,
  },
  need: {
    heading: "What's the difference between house clearance and property clearance?",
    capsule:
      "A house clearance is usually booked by the family living in or emptying a home. A property clearance is the same work instructed by someone acting for the property, such as an executor, solicitor, estate agent or landlord, who needs the whole building empty and documented, often without visiting it themselves.",
    paragraphs: [
      "That difference shapes how the job runs. Property clearances are usually done on key access, with the instruction coming by email or phone from someone who may live hundreds of miles away. We confirm the scope in writing, photograph each room before and after, and report back when the keys are returned.",
      "It also includes the parts of a property a normal house clearance can skip: garages, lofts, sheds, greenhouses and outbuildings, and sometimes the garden itself. Buyers and valuers expect those empty too, so we quote for the whole site from your photos or a walk-round.",
      "Where the property belonged to someone who has died, the executor's priorities come first: paperwork, jewellery, cash and anything that looks like it matters is set aside and returned before anything else is loaded.",
    ],
    image: img.garageStorage,
  },
  pricing: {
    heading: "How much does property clearance cost?",
    capsule:
      "A whole property is quoted individually, from photos or a free walk-round, and the figure covers labour, loading, transport and licensed disposal. Executors, agents and landlords get it in writing before anything is moved, so it can go to the estate or the file as a single agreed cost.",
    variant: "standard",
    typical:
      "A whole property normally needs several loads once the loft, the garage and the outbuildings are counted. We look first and price the lot, rather than quoting a room and adding to it later.",
    note: "Photos of each room and each outbuilding are enough for a fixed quote. If nobody local holds a key, we can survey and clear from key access and send photographs when it is empty.",
  },
  included: {
    heading: "What is included in a property clearance?",
    intro: "The whole property, inside and out, with documentation for whoever instructed the work.",
    rows: [
      { item: "Every room of the main building", details: "Furniture, white goods, carpets, curtains and general contents from every floor." },
      { item: "Loft and cellar", details: "Stored boxes, old furniture, water tanks that have been disconnected and insulation offcuts." },
      { item: "Garage and outbuildings", details: "Tools, bikes, garden machinery, pots and stored items, with sheds and greenhouses emptied." },
      { item: "Garden and exterior", details: "Garden furniture, broken fencing, green waste and builders' rubble from the grounds." },
      { item: "Valuables and documents set aside", details: "Cash, jewellery, photographs and paperwork returned to the executor or instructing party." },
      { item: "Key handling", details: "Collection and return of keys from solicitors, agents, key safes or neighbours." },
      { item: "Written confirmation", details: "Dated photos of every cleared area and a summary of what was removed, for the estate or agency file." },
      { item: "Left ready for sale or handover", details: "Rooms swept and left clear for valuers, buyers, cleaners or the next tenant." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does a property clearance work?",
    intro: "Instructed remotely, confirmed in writing, documented at the end.",
    steps: [
      {
        title: "Send photos or arrange a visit",
        body: "Photos of each room and outbuilding from you, the agent or a relative are enough for a written quote. If nobody can take them, we can visit with the keys.",
      },
      {
        title: "We confirm scope, keys and date",
        body: `We set out what is being cleared, what is being set aside and where the keys are held. ${business.openingHoursShort}.`,
      },
      {
        title: "We clear, document and return the keys",
        body: "The team clears the whole property, photographs each area, returns valuables and keys, and confirms completion in writing.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro:
      "Real photographs from one of our own clearances — the same garage before and after the bicycle, tyres, old electronics and stored items were removed. We never use stock or AI imagery in this section.",
    pair: pairs.garage,
  },
  sensitive: {
    heading: "Clearing a property for an estate",
    paragraphs: [
      "Executors and solicitors often instruct us without being able to attend, sometimes from the other side of the country. We are used to that: scope agreed by email, keys collected from your office or the agent, and a written record of the clearance for the estate file.",
      "Anything that looks personal or valuable is set aside and returned rather than loaded, and if the family want to go through the rooms first we work around that. Your solicitor can advise on what should be removed before or after probate is granted; we simply fit around the timing they set.",
    ],
    points: [
      "Instruction by email, with scope and price confirmed in writing",
      "Keys collected from and returned to solicitors, agents or neighbours",
      "Valuables, documents and photographs set aside for the executor",
      "Dated before-and-after photos for the estate file",
    ],
    cta: { label: "Talk to us about your situation", href: "/contact" },
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "for a property clearance?",
    capsule: `When you are instructing on behalf of an estate or a client, the carrier's paperwork matters as much as the price. Our registration ${reg} is on the Environment Agency public register, we are insured for work inside unoccupied properties, and we confirm every job in writing.`,
    points: standardProofPoints,
    dutyOfCare: false,
    image: img.clearedExterior,
  },
  areas: {
    heading: "Property clearance across Windsor and Berkshire",
    intro: `We are based in ${business.baseArea}, next to Windsor, and clear properties across Berkshire, South Buckinghamshire and North Surrey, including:`,
    links: areaLinks(["beaconsfield", "gerrards-cross", "ascot"]),
  },
  faq: {
    heading: "Property clearance questions",
    intro: "What executors, solicitors, estate agents and landlords ask before instructing us.",
    items: [
      {
        question: "What is the difference between house clearance and property clearance?",
        answer: "The work is similar, but a property clearance is usually instructed by someone acting for the property, such as an executor, solicitor, agent or landlord, and covers the whole site including lofts, garages and outbuildings. It is typically done on key access with written confirmation at the end.",
      },
      {
        question: "Do you work with solicitors and executors?",
        answer: "Yes, a large share of our property clearances are instructed by solicitors and executors who cannot attend in person. We agree scope and price by email, collect keys from your office or the agent, and send dated photos and a written summary when the property is clear.",
      },
      {
        question: "What happens to valuables found during the clearance?",
        answer: "Anything that looks personal or valuable, such as cash, jewellery, documents and photographs, is set aside rather than loaded and returned to the executor or instructing party. Tell us beforehand if there is something specific the family is looking for.",
      },
      {
        question: "How much does it cost to clear a whole property?",
        answer:
          "There is no fixed price for a property clearance — it depends entirely on what is inside. We quote the complete job in writing from photos or a free visit, covering labour, loading, transport and licensed disposal, and the figure does not change on the day. A whole property usually needs several loads once the loft, garage and outbuildings are counted.",
      },
      {
        question: "Do you clear garages, lofts and outbuildings?",
        answer: "Yes, a property clearance covers the whole site: loft, cellar, garage, sheds, greenhouses and the garden if needed. Tell us about each area when you send photos so the quote covers everything the buyer or valuer will expect to be empty.",
      },
      {
        question: "How long does a property clearance take?",
        answer: "A typical three-bedroom house with a garage takes one to two days depending on volume and access, and larger or fuller properties are planned over more loads. We confirm the expected timescale with the written quote rather than guessing on the day.",
      },
      {
        question: "Can you collect the keys from an agent or solicitor?",
        answer: "Yes, we collect keys from solicitors' offices, estate agents, key safes or neighbours and return them the same way. We confirm the handover arrangement in writing before the clearance date.",
      },
      {
        question: "What documentation do I receive?",
        answer: "You receive dated photos of each cleared area and a written summary of what was removed and when, with our waste carrier registration number, for the estate or agency file. Waste transfer notes are available for commercial or landlord-instructed work.",
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "house-clearance", anchor: "House clearance for families clearing a home", blurb: "Full and part clearances, including probate and bereavement." },
      { slug: "flat-clearance", anchor: "Flat clearance with lift, stair and parking access", blurb: "Apartments cleared for executors, agents and landlords." },
      { slug: "garden-clearance", anchor: "Garden clearance for overgrown or cluttered grounds", blurb: "Sheds, fencing, green waste and rubble cleared with the property." },
    ],
  },
  cta: {
    heading: "Need a property emptied?",
    subheading: "Send photos, get a written quote",
    body: "Photos of each room and outbuilding are enough for a fixed quote in writing. We clear properties across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
