import type { ServicePageData } from "./types";
import { img } from "./images";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText } from "../pricing";

export const officeClearance: ServicePageData = {
  slug: "office-clearance",
  meta: {
    title: `Office Clearance Windsor from ${fromPriceText}`,
    description: `Office clearance in Windsor and Berkshire from ${fromPriceText} a load. Desks, chairs, IT and filing removed by a licensed carrier, with waste transfer notes.`,
  },
  hero: {
    eyebrow: "Office clearance · Windsor and Berkshire",
    heading: "Office Clearance Windsor",
    lead: "Office furniture, IT equipment and fit-out waste cleared from workplaces across Windsor, Berkshire and around 30 miles beyond by a licensed, insured commercial waste carrier. We work to your lease dates and outside your working hours, so the business keeps running while the space is emptied.",
    priceAnchor: "Free surveys, fixed prices in writing",
    image: img.officeBulkBags,
  },
  need: {
    heading: "When do you need an office clearance?",
    capsule:
      "Office clearance is usually triggered by a move, a downsizing, a refit or a lease ending with a dilapidations clause. The aim is the same each time: every desk, chair, cabinet and cable gone by a fixed date, with paperwork showing the waste was handled legally.",
    paragraphs: [
      "Most office clearances are a mix of furniture and electricals: banks of desks, task chairs, pedestals, meeting tables, filing cabinets, shelving, monitors, printers and the boxes nobody opened after the last move. We dismantle what needs dismantling, carry it out and load it, floor by floor if necessary.",
      "Electrical equipment cannot go in general waste. Monitors, computers, printers and kitchen appliances are kept separate and disposed of legally as electrical waste, and you receive a waste transfer note for your records.",
      "If your landlord has set a handover date, tell us when you send photos. Clearances are scheduled around that date, including early mornings, evenings and weekends, so your staff are not working around us.",
    ],
    image: img.loadedCardboardVehicle,
  },
  pricing: {
    heading: "How much does office clearance cost?",
    capsule:
      "Office clearance is quoted after a free survey, or from photos and a simple inventory if that is quicker. You get one fixed figure covering labour, loading, transport and licensed disposal, with waste transfer notes issued for the whole job.",
    variant: "standard",
    typical:
      "A small serviced office is often a single visit; a whole floor of desks, chairs, pedestals and IT is normally several. We confirm which before you commit to anything.",
    note: "A floor plan, a photo of each area or a walk-round video is enough for a fixed quote. Out-of-hours and weekend work is quoted the same way.",
  },
  included: {
    heading: "What is included in an office clearance?",
    intro: "Everything is carried out, loaded and disposed of by our team, with a waste transfer note supplied for business waste.",
    rows: [
      { item: "Desks and workstations", details: "Bench desks, single desks, pedestals and screens, dismantled where required." },
      { item: "Chairs", details: "Task chairs, meeting chairs and reception seating." },
      { item: "IT and electrical equipment", details: "Monitors, computers, printers and small appliances, kept separate and disposed of legally as electrical waste." },
      { item: "Filing cabinets and storage", details: "Metal cabinets, tambour units, lockers and cupboards." },
      { item: "Shelving and racking", details: "Free-standing shelving and light racking, dismantled and removed." },
      { item: "Kitchen and breakout furniture", details: "Fridges, microwaves, tables and soft seating from staff areas." },
      { item: "Boxes and general waste", details: "Archive boxes, packaging, stationery and bagged general waste." },
      { item: "Archive boxes and paperwork", details: "Cleared with the rest of the office. Tell us if any of it is confidential so we can agree handling when you book." },
      { item: "Waste transfer note", details: "Duty-of-care documentation supplied for every business clearance." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does an office clearance work?",
    intro: "Planned around your handover date, with paperwork at the end.",
    steps: [
      {
        title: "Send photos or an inventory",
        body: "Photos of each area, a floor plan or a simple list of furniture is enough for a fixed price. Tell us the handover date and any lift or loading-bay rules.",
      },
      {
        title: "We schedule around your business",
        body: `We agree a slot that suits you, including early mornings, evenings and weekends. ${business.openingHoursShort}.`,
      },
      {
        title: "We clear, load and document it",
        body: "The team dismantles, carries and loads everything, leaves the floor clear and supplies your waste transfer note.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro: "Real photographs from our own office clearances will be shown here as clients agree to share them. We never use stock or AI imagery in this section.",
    pair: null,
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "for office clearance?",
    capsule: `Businesses carry a legal duty of care for their waste, so the carrier you choose matters. Our registration ${reg} is on the Environment Agency public register, we supply waste transfer notes, and we are insured for work inside commercial premises.`,
    points: standardProofPoints,
    dutyOfCare: false,
    image: img.cardboardItems,
  },
  areas: {
    heading: "Office clearance across Windsor and Berkshire",
    intro: "We clear offices in business parks and town centres across Berkshire, South Buckinghamshire and North Surrey, including:",
    links: areaLinks(["staines", "maidenhead", "egham"]),
  },
  faq: {
    heading: "Office clearance questions",
    intro: "What facilities managers and office managers ask us before they book.",
    items: [
      {
        question: "How much does office clearance cost?",
        answer:
          "Office clearance is priced after a free survey, or from photos and an inventory if that suits you better. The quote is one fixed figure covering labour, loading, transport and licensed disposal, and it does not change on the day. We do not publish a fixed office price because a serviced room and a whole floor are not the same job.",
      },
      {
        question: "Do you dispose of IT equipment and electricals?",
        answer: "Yes, monitors, computers, printers and appliances are kept separate from general waste and disposed of legally as electrical waste. Remove or wipe any data-bearing drives before collection.",
      },
      {
        question: "Can you clear an office outside working hours?",
        answer: `Yes, we are open seven days a week from 6am, so early-morning, evening and weekend clearances are routine. Tell us the building's access hours and we will plan the slot around them.`,
      },
      {
        question: "Do we get a waste transfer note?",
        answer: "Yes, every business clearance comes with a waste transfer note as part of your duty-of-care records. It shows what was removed, when, and by which licensed carrier.",
      },
      {
        question: "Do you take desks, chairs and filing cabinets?",
        answer: "Yes, all standard office furniture is taken and dismantled where needed, including desks, chairs, metal cabinets and racking.",
      },
      {
        question: "How long does an office clearance take?",
        answer: "It depends on the volume, the number of floors and whether there is lift or loading-bay access, which is why we ask for photos before quoting. A small office is usually cleared in a single visit, while larger floors are planned over more than one load.",
      },
      {
        question: "Can you work to a dilapidations or lease-end deadline?",
        answer: "Yes, clearances are scheduled to your handover date so the space is empty when the landlord inspects it. Tell us the date when you request a quote and we will confirm the slot in writing.",
      },
      {
        question: "Do you clear confidential paperwork?",
        answer: "Paperwork and archive boxes can be cleared with the rest of the office. If any of it is confidential, tell us when you book so we can agree how it should be handled before collection.",
        confirm: true,
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "commercial-clearance", anchor: "Commercial clearance for shops, warehouses and units", blurb: "Retail, storage and light-industrial premises cleared to a deadline." },
      { slug: "wait-and-load", anchor: "Wait and load for fit-out and packaging waste", blurb: "We arrive, load and leave: no skip in the car park." },
      { slug: "property-clearance", anchor: "Property clearance for commercial agents", blurb: "Whole premises cleared for agents, landlords and solicitors." },
    ],
  },
  cta: {
    heading: "Need the office empty by a date?",
    subheading: "Send photos, get a price",
    body: "Photos or a short inventory are enough for a fixed quote with the number of loads. We clear offices across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
