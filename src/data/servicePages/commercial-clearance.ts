import type { ServicePageData } from "./types";
import { img } from "./images";
import { pairs } from "../gallery";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText, hardcoreRate, soilRate } from "../pricing";

export const commercialClearance: ServicePageData = {
  slug: "commercial-clearance",
  meta: {
    title: "Commercial Clearance Windsor",
    description: `Commercial clearance in Windsor and Berkshire from ${fromPriceText} a load. Shops, warehouses and units cleared by a licensed carrier with waste transfer notes.`,
  },
  hero: {
    eyebrow: "Commercial clearance · Windsor and Berkshire",
    heading: "Commercial Clearance Windsor",
    lead: "Shops, warehouses, storage units and light-industrial premises cleared across Windsor, Berkshire and around 30 miles beyond by a licensed, insured commercial waste carrier. We handle the stock, fixtures, packaging and fit-out waste, and supply the waste transfer note your duty of care requires.",
    priceAnchor: "Free surveys, fixed prices in writing",
    image: img.bulkBags,
  },
  need: {
    heading: "What is commercial clearance?",
    capsule:
      "Commercial clearance is the removal of waste, fixtures and unwanted stock from business premises, such as a shop closing down, a warehouse being handed back, or a unit being refitted. A licensed carrier loads it, disposes of it legally and documents the transfer.",
    paragraphs: [
      "The jobs vary more than house clearances. A retail unit might need shelving, counters, mannequins and a stockroom of cardboard cleared before the keys go back. A warehouse might be pallets, racking and bulk bags of packaging. A workshop might be offcuts, old machinery parts and rubble from an altered floor.",
      "Because commercial waste is covered by a legal duty of care, every business clearance comes with a waste transfer note showing what was removed and by whom. Electricals are kept separate and disposed of legally as electrical waste.",
      "Access is usually the practical question: loading bays, service roads, shutters, lifts and estate rules. Tell us about them when you send photos and we will plan the vehicle and the timing around them, including early mornings and weekends.",
    ],
    image: img.loadedBulky,
  },
  pricing: {
    heading: "How much does commercial clearance cost?",
    capsule: `Commercial work is quoted after a free survey, or from photos and a walk-round video if that is faster. One fixed figure covers labour, loading, transport and licensed disposal, with waste transfer notes for your records. Clean hardcore and soil from a refit are the exception: they carry a published rate of ${hardcoreRate} for hardcore and ${soilRate} for soil.`,
    variant: "commercial",
    typical:
      "A single shop unit is often one visit; a warehouse or a full refit strip-out is normally several, scheduled around your trading hours.",
    note: "Photos or a walk-round video are enough for a fixed quote and a schedule. Out-of-hours and phased clearances are quoted the same way.",
  },
  included: {
    heading: "What is included in a commercial clearance?",
    intro: "We clear, load and document the job. Tell us what is staying and about any access rules on the site.",
    rows: [
      { item: "Shop fittings", details: "Shelving, counters, display units, rails and signage from retail units." },
      { item: "Stock and packaging", details: "Unsold stock, cardboard, pallets, shrink-wrap and bulk bags." },
      { item: "Warehouse racking and shelving", details: "Light racking and free-standing shelving, dismantled and removed." },
      { item: "Furniture and fixtures", details: "Tables, seating, reception furniture and kitchen units from staff areas." },
      { item: "Electricals", details: "Tills, monitors, refrigeration units and appliances, kept separate and disposed of legally as electrical waste." },
      { item: "Fit-out and refurbishment waste", details: "Plasterboard offcuts, timber, flooring and bagged builders' waste." },
      { item: "Clean hardcore and soil", details: "From altered floors or yards, priced per load or ton at the published rate on our price list." },
      { item: "Archive boxes and paperwork", details: "Cleared with the rest of the premises. Tell us if any of it is confidential so we can agree handling when you book." },
      { item: "Waste transfer note", details: "Duty-of-care documentation supplied for every commercial job." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does a commercial clearance work?",
    intro: "Quoted from photos, scheduled around the site, documented at the end.",
    steps: [
      {
        title: "Send photos or a walk-round video",
        body: "Show us each area and tell us the handover date and any access rules: loading bays, shutters, lift sizes or estate hours.",
      },
      {
        title: "We fix a price and a schedule",
        body: `We confirm the number of loads, the price and the slot, including early mornings and weekends. ${business.openingHoursShort}.`,
      },
      {
        title: "We clear, load and hand over the paperwork",
        body: "The team dismantles, carries and loads everything, leaves the unit clear and supplies your waste transfer note.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro:
      "Real photographs from one of our own commercial clearances — the same parking bay before and after stored furniture, equipment and containers were removed. We never use stock or AI imagery in this section.",
    pair: pairs.parkingBay,
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "for commercial waste?",
    capsule: `Your business is responsible for its waste until it reaches a licensed facility, so the carrier you hire matters. Our registration ${reg} is on the Environment Agency public register, every job comes with a waste transfer note, and our vehicles are ULEZ and Euro 6 compliant.`,
    points: standardProofPoints,
    dutyOfCare: false,
    image: img.loadingBay,
  },
  areas: {
    heading: "Commercial clearance across Windsor and Berkshire",
    intro: "We clear trading estates, high-street units and warehouses across Berkshire, South Buckinghamshire and North Surrey, including:",
    links: areaLinks(["staines", "langley", "maidenhead"]),
  },
  faq: {
    heading: "Commercial clearance questions",
    intro: "What business owners, facilities teams and commercial agents ask before booking.",
    items: [
      {
        question: "What is commercial clearance and how much does it cost?",
        answer:
          "Commercial clearance is the removal of waste, fittings and stock from business premises by a licensed carrier, with waste transfer notes issued for every load. It is priced after a free survey or from photos rather than from a fixed list, because a serviced office and a warehouse strip-out are not comparable jobs. Heavy clean hardcore and soil carry a published per-ton rate.",
      },
      {
        question: "Do you clear shops and warehouses?",
        answer: "Yes, retail units, warehouses, storage units and light-industrial premises are all covered. Shelving, racking, counters, pallets and stock are dismantled where needed and removed in one planned visit or several loads.",
      },
      {
        question: "Do we get a waste transfer note?",
        answer: "Yes, a waste transfer note is supplied for every commercial clearance as part of your duty-of-care records. It records what was removed, the date and our carrier registration number.",
      },
      {
        question: "Can you do regular or contract collections?",
        answer: "We can discuss scheduled collections for businesses that generate waste regularly, such as weekly or monthly packaging and stock clearances. Tell us the volume and frequency and we will confirm what we can offer and at what price.",
        confirm: true,
      },
      {
        question: "Can you clear premises outside trading hours?",
        answer: `Yes, we are open seven days a week from 6am, so early-morning, evening and weekend clearances are routine. Tell us the estate or centre's access hours and we will fit the slot inside them.`,
      },
      {
        question: "Can you work with loading bays and restricted access?",
        answer: "Yes, tell us about loading bays, service roads, shutters, lifts and parking restrictions when you send photos and we will plan the vehicle and timing around them. Our vehicles are ULEZ and Euro 6 compliant, so low-emission zones are not a problem.",
      },
      {
        question: "What commercial waste can you not take?",
        answer: "We cannot take hazardous waste such as asbestos, paint and other liquids, gas bottles, chemicals or clinical waste. If your premises hold anything you are unsure about, ask when you request a quote and we will tell you before we visit.",
        confirm: true,
      },
      {
        question: "How fast can you clear a commercial unit?",
        answer: `Most units are cleared within days of the quote, and small units in a single visit. ${business.sameDayLine}`,
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "office-clearance", anchor: "Office clearance for desks, IT and filing", blurb: "Workplaces cleared to lease-end and dilapidations dates." },
      { slug: "wait-and-load", anchor: "Wait and load for refit and packaging waste", blurb: "We load and leave in one visit, so no skip sits outside your unit." },
      { slug: "property-clearance", anchor: "Whole-property clearance for agents and landlords", blurb: "Premises emptied completely before handover or sale." },
    ],
  },
  cta: {
    heading: "Premises to clear?",
    subheading: "Send photos, get a price",
    body: "Photos or a quick walk-round video are enough for a fixed quote and a schedule. We clear commercial premises across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
