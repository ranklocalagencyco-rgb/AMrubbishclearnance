import type { ServicePageData } from "./types";
import { img } from "./images";
import { pairs } from "../gallery";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText, fromWeightText, fullWeightText, hardcoreRate, soilRate } from "../pricing";

export const gardenClearance: ServicePageData = {
  slug: "garden-clearance",
  meta: {
    title: `Garden Clearance Windsor from ${fromPriceText}`,
    description: `Garden clearance in Windsor and Berkshire from ${fromPriceText} a quarter load. Green waste, sheds, fencing, soil and rubble cleared by a licensed carrier.`,
  },
  hero: {
    eyebrow: "Garden clearance · Windsor and Berkshire",
    heading: "Garden Clearance Windsor",
    lead: "Green waste, old fencing, shed contents, soil and rubble cleared from gardens across Windsor, Berkshire and around 30 miles beyond by a licensed, insured local team. We bag, carry and load everything ourselves, so you are not left with a pile by the gate.",
    priceAnchor: "Free quotes, fixed before we start",
    image: img.gardenRenovation,
  },
  need: {
    heading: "When do you need a garden clearance?",
    capsule:
      "Garden clearance is for the waste a weekly bin cannot take: heaps of cuttings after a tidy-up, a collapsed fence, a shed being emptied, or soil and rubble left by landscaping. We collect it from where it lies, load it and take it to a licensed facility.",
    paragraphs: [
      "The most common jobs are end-of-season clear-outs and the aftermath of a landscaping project: branches, hedge trimmings, turf, broken pots, rotten decking and fence panels. Garden waste is bulky but light, so it usually fits the load sizes well and a quarter or half load covers most gardens.",
      "Soil, hardcore and rubble are different. They are heavy, so they are priced per load or ton rather than by volume, and we need to know roughly how many rubble sacks there are before we quote. A photo of the pile next to something for scale is usually enough.",
      "Sheds, garden furniture and old barbecues can go too. Tell us whether the shed is already down or still standing when you ask for a price, so we can plan the right amount of labour.",
    ],
    image: img.gardenWorkersAi,
  },
  pricing: {
    heading: "How much does garden clearance cost?",
    capsule: `Mixed garden waste is quoted for your garden, from a photo of the pile or a free look round — cuttings compress, sheds do not, and a photograph tells us more than a room count. Clean soil and clean hardcore are the exception: they are heavy and uniform, so they carry a published rate of ${hardcoreRate} for hardcore and ${soilRate} for soil.`,
    variant: "garden",
    typical:
      "Send a photo of the pile with something in shot for scale — a wheelie bin, a door, a person. That is usually all we need to price it the same day.",
    note: "Cutting, digging and dismantling are quoted separately from removal, so you can see what you are paying for. Ask when you send the photos.",
  },
  included: {
    heading: "What is included in a garden clearance?",
    intro: "We collect from wherever the waste is in the garden, including rear gardens with side access only.",
    rows: [
      { item: "Green waste", details: "Branches, hedge trimmings, grass, leaves, turf and plants, bagged or loose." },
      { item: "Timber and decking", details: "Rotten decking, pergola timbers, old sleepers and broken garden structures." },
      { item: "Fencing", details: "Fence panels, posts and trellis. Removal of panels that are already down or loosened." },
      { item: "Old garden furniture", details: "Tables, chairs, benches, parasols and barbecues." },
      { item: "Soil and rubble", details: "Clean soil and clean hardcore, priced per load or ton at the published rate on our price list." },
      { item: "Shed contents", details: "Tools, pots, compost bags and stored items from sheds and outbuildings." },
      { item: "Tree cuttings", details: "Logs, branches and brash from tree work you have already had done." },
      { item: "Bagged waste", details: "Builders' bags, rubble sacks and garden refuse sacks left after a project." },
    ],
    notAccepted: `${notAcceptedStandard} Invasive plants such as Japanese knotweed need specialist handling and are not collected as general green waste.`,
  },
  process: {
    heading: "How does garden clearance work?",
    intro: "From photo to cleared garden in three steps.",
    steps: [
      {
        title: "Send a photo of the pile",
        body: "A photo of the waste with something for scale tells us the load size, or the number of rubble sacks for soil and hardcore. WhatsApp, the quote form or a call all work.",
      },
      {
        title: "We confirm the price and access",
        body: `We agree the load size and how we will reach the garden: through the house, a side gate or a rear access. ${business.openingHoursShort}.`,
      },
      {
        title: "We bag, load and remove it",
        body: "The team bags loose waste, carries everything to the vehicle and leaves the area clear. Nothing is left on the pavement or by the gate.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro:
      "Real photographs from one of our own garden clearances — the same stretch of fence before and after a long pile of cut branches and green waste was taken away. We never use stock or AI imagery in this section.",
    pair: pairs.greenWaste,
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "for garden waste?",
    capsule: `Garden waste dumped by an unlicensed collector is one of the most common fly-tipping finds, and the householder can be fined for it. Our registration ${reg} is on the Environment Agency public register, and our vehicles are ULEZ and Euro 6 compliant.`,
    points: standardProofPoints,
    dutyOfCare: false,
    image: img.gardenSoil,
  },
  areas: {
    heading: "Garden clearance across Windsor and Berkshire",
    intro: `Based in ${business.baseArea} beside Windsor, we cover gardens across Berkshire, South Buckinghamshire and North Surrey, including:`,
    links: areaLinks(["maidenhead", "marlow", "ascot"]),
  },
  faq: {
    heading: "Garden clearance questions",
    intro: "Answers to the questions we hear most about garden waste.",
    items: [
      {
        question: "How much does garden clearance cost?",
        answer: `Mixed garden waste is quoted for the garden in front of us rather than from a fixed price — send a photo of the pile with something for scale and we will price it, with cutting, loading and licensed disposal included. Clean soil and clean hardcore are the exception: they are charged at a published rate of ${hardcoreRate} for hardcore and ${soilRate} for soil.`,
      },
      {
        question: "Do you take soil and rubble?",
        answer: `Yes, clean soil and clean hardcore are collected and priced per load or ton because of their weight. One load is roughly 40 rubble sacks, so count the sacks or send a photo and we will confirm the price.`,
      },
      {
        question: "How is garden waste priced, by weight or by volume?",
        answer: `By load size, with a weight allowance built into each one: a quarter load covers up to ${fromWeightText} and a full load up to ${fullWeightText}. Light, bulky waste such as hedge trimmings is priced on the space it takes, while heavy soil and rubble use the per-ton rates.`,
      },
      {
        question: "Can you clear an overgrown garden?",
        answer: "We remove the cuttings, brash and green waste once the growth has been cut back, and we can discuss light cutting-back as part of the job when you send photos. Tell us what you need done and we will confirm what is included before we quote.",
        confirm: true,
      },
      {
        question: "Do you take sheds and fencing?",
        answer: "Yes, we remove shed timber, panels, posts and trellis that are already dismantled or loosened. If the shed or fence is still standing, tell us when you ask for a price and we will confirm whether dismantling can be included.",
        confirm: true,
      },
      {
        question: "What green waste can you not take?",
        answer: "Invasive species such as Japanese knotweed, giant hogweed and Himalayan balsam need specialist handling under controlled-waste rules, so they are not collected as general garden waste. Everything else that grows in a garden is fine.",
      },
      {
        question: "How quickly can you collect garden waste?",
        answer: `We are open seven days a week from 6am, and most collections are booked within days of your photos. ${business.sameDayLine}`,
      },
      {
        question: "Is garden clearance cheaper than a skip?",
        answer: "For most gardens, yes: there is no permit to pay for, no loading to do yourself and you pay only for the space your waste takes up. A skip also has to sit on your drive or the road for days, whereas we arrive, load and leave in one visit.",
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "house-clearance", anchor: "House clearance alongside the garden", blurb: "Clear the house and the garden in one booking." },
      { slug: "wait-and-load", anchor: "Wait and load for landscaping waste", blurb: "The skip-hire alternative for rubble, soil and project waste." },
      { slug: "property-clearance", anchor: "Whole-property clearance including outbuildings", blurb: "Garages, sheds and gardens cleared with the property." },
    ],
  },
  cta: {
    heading: "Got a pile that needs to go?",
    subheading: "Send a photo, get a price",
    body: "One photo of the waste is enough for a firm quote. We collect from gardens across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
