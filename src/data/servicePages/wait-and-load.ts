import type { ServicePageData } from "./types";
import { img } from "./images";
import { pairs } from "../gallery";
import { areaLinks, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText, fromWeightText, fullWeightText, priceRangeText, loadPrices } from "../pricing";

const quarter = loadPrices[0];
const half = loadPrices[1];
const threeQuarter = loadPrices[2];
const full = loadPrices[loadPrices.length - 1];

export const waitAndLoad: ServicePageData = {
  slug: "wait-and-load",
  meta: {
    title: "Wait and Load Rubbish Removal Windsor",
    description: `Wait and load rubbish removal in Windsor from ${fromPriceText}: the skip-hire alternative with no permit, no loading and nothing left outside. Licensed carrier.`,
  },
  hero: {
    eyebrow: "Wait and load · The skip-hire alternative",
    heading: "Wait and Load Rubbish Removal Windsor",
    lead: "Wait and load is rubbish removal without the skip: our vehicle and crew arrive, load your waste while you wait and drive it away the same visit, anywhere across Windsor, Berkshire and around 30 miles beyond. No permit, no loading yourself and no skip sitting on your drive for a fortnight.",
    priceAnchor: `Wait and load from ${fromPriceText}`,
    image: img.brandedVan,
  },
  need: {
    heading: "What is wait and load rubbish removal?",
    capsule:
      "Wait and load means a van and crew come to you, load the waste you point at, and leave with it in the same visit. You pay for the space your waste takes up, the labour is included, and because nothing is left on the road there is no skip permit to arrange.",
    paragraphs: [
      "It suits almost any job where a skip would normally be ordered: a garage or loft clear-out, a kitchen or bathroom rip-out, landscaping waste, a flat on an upper floor, or a house on a street where a skip cannot legally sit. The crew does the carrying from wherever the waste is, not just from the kerb.",
      "The practical difference is time. A skip is delivered, sits for days or weeks while you fill it, then is collected. Wait and load is one visit of between fifteen minutes and an hour, depending on the load size, after which the waste is already on its way to a licensed facility.",
      "Pricing is by load size rather than by skip size. If your waste only fills a quarter of the vehicle, you pay the quarter-load price, which is where most skips fall down: you pay for the whole skip whether it is full or not.",
    ],
    image: img.loadedTipperMixed,
  },
  pricing: {
    heading: "How much does wait and load cost?",
    capsule: `Wait and load costs ${priceRangeText} depending on load size, from a quarter load (up to ${fromWeightText}, ${quarter.labour} of loading included) to a full load (up to ${fullWeightText}, ${full.labour} of loading included). Disposal is included and there is no permit to pay for.`,
    /**
     * The one service the published list actually prices, because it is sold by the load. Every
     * other page uses PricingQuote — see the header of src/data/pricesPage.ts.
     */
    mode: "table",
    variant: "standard",
    note: "Not sure how much you have? Send a photo and we will tell you the load size before we come.",
  },
  comparison: {
    heading: "Is wait and load cheaper than skip hire?",
    capsule: `For most household and small trade jobs, yes. A skip on the road needs a council permit that typically costs £30 to £100, you do the loading yourself, and you pay for the whole skip whether or not you fill it. Wait and load starts at ${fromPriceText} with loading included, and you pay only for the space used.`,
    rows: [
      { factor: "Cost", waitAndLoad: `${priceRangeText} by load size, loading and disposal included. Pay only for the space your waste takes up.`, skipHire: "Fixed price per skip size whether you fill it or not, plus a permit if it sits on the road." },
      { factor: "Convenience", waitAndLoad: "One visit. The vehicle arrives, is loaded and leaves the same day.", skipHire: "Delivered, left for days or weeks, then collected on a separate visit." },
      { factor: "Labour", waitAndLoad: "Our crew carries and loads everything, from inside the property if needed.", skipHire: "You load it yourself, or pay someone to." },
      { factor: "Permits", waitAndLoad: "None needed. Nothing is left on the highway.", skipHire: "A council permit is required for any skip on a public road, typically £30 to £100." },
      { factor: "Time on site", waitAndLoad: `Between ${quarter.labour} and ${full.labour} depending on load size.`, skipHire: "Usually 7 to 14 days of hire, with the skip on your drive or the road throughout." },
      { factor: "Access", waitAndLoad: "Works on narrow streets, flats, shared drives and anywhere a skip cannot be dropped.", skipHire: "Needs space for the lorry to drop and collect, and a legal place for the skip to sit." },
    ],
    footnote: "Permit costs and hire periods are typical figures for UK councils and skip-hire firms, quoted to help you compare. Check your local council for its current permit fee.",
  },
  included: {
    heading: "What is included in a wait and load collection?",
    intro: "The labour and the disposal are part of the price. You point, we load.",
    rows: [
      { item: "Loading labour", details: `From ${quarter.labour} for a quarter load to ${full.labour} for a full load, built into each price.` },
      { item: "Collection from inside the property", details: "Garages, lofts, flats and rear gardens, not just the kerbside." },
      { item: "General household and garden waste", details: "Furniture, boxes, bags, green waste, timber and broken fixtures." },
      { item: "Renovation waste", details: "Kitchen and bathroom rip-outs, plasterboard, flooring and bagged builders' waste." },
      { item: "Bulky items", details: "Sofas, beds, wardrobes and appliances, with itemised surcharges where shown in the pricing table." },
      { item: "Licensed disposal", details: "Waste taken directly to licensed waste transfer facilities." },
      { item: "No permit, no skip", details: "Nothing is left on the road, so there is no council permit and no obstruction." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does wait and load work?",
    intro: "One visit, three steps.",
    steps: [
      {
        title: "Send a photo for a load size",
        body: "A photo of the pile tells us whether it is a quarter, half, three-quarter or full load, so you know the price before we come.",
      },
      {
        title: "We arrive at the agreed time",
        body: `You show us what goes. ${business.sameDayLine}`,
      },
      {
        title: "We load and drive away",
        body: "The crew loads everything, the vehicle leaves the same visit and the waste goes straight to a licensed facility.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after",
    intro:
      "Real photographs from one of our own collections — the same garden corner before and after pallets, bags and mixed bulky waste were loaded and taken away. We never use stock or AI imagery in this section.",
    pair: pairs.gardenBulky,
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "instead of a skip?",
    capsule: `With a skip you still need to know where the waste ends up; with us you can check. Our registration ${reg} is on the Environment Agency public register, we are insured, and the prices above are the prices you pay.`,
    points: standardProofPoints,
    dutyOfCare: true,
    image: img.parkingAccess,
  },
  areas: {
    heading: "Wait and load across Windsor and Berkshire",
    intro: `We are based in ${business.baseArea}, next to Windsor, and collect across Berkshire, South Buckinghamshire and North Surrey, including:`,
    links: areaLinks(["langley", "datchet", "staines"]),
  },
  faq: {
    heading: "Wait and load questions",
    intro: "The questions people ask when they are deciding between a van and a skip.",
    items: [
      {
        question: "What is wait and load rubbish removal?",
        answer: "Wait and load is a rubbish removal service where a van and crew arrive, load your waste while you wait, and drive it away in the same visit. There is no skip left on your drive or the road, and the loading is done for you.",
      },
      {
        question: "Is wait and load cheaper than skip hire?",
        answer: `For most household jobs, yes: there is no permit to pay for (typically £30 to £100 for a skip on the road), no loading labour to hire, and you pay only for the space your waste uses. Prices start at ${fromPriceText} for a quarter load with loading and disposal included.`,
      },
      {
        question: "Do I need a permit?",
        answer: "No, a permit is only needed when a skip sits on a public road, and our vehicle leaves in the same visit. Nothing is left on the highway, so there is nothing to apply for.",
      },
      {
        question: "How long does the crew stay?",
        answer: `Loading time is built into each price: ${quarter.labour} for a quarter load, ${half.labour} for a half load and ${full.labour} for a three-quarter or full load. If a job runs over, extra labour is charged at the published rate rather than a surprise fee.`,
      },
      {
        question: "What are the weight limits?",
        answer: `Each load size carries a weight allowance: ${fromWeightText} for a quarter load, ${half.maxWeightKg} kg for a half, ${threeQuarter.maxWeightKg} kg for three-quarters and ${fullWeightText} for a full load. Heavy clean soil and hardcore are priced per ton instead, so tell us if your waste is mostly rubble.`,
      },
      {
        question: "Do I have to load anything?",
        answer: "No, loading is included in the price and the crew carries everything from where it is, including inside the property. You just show us what goes and what stays.",
      },
      {
        question: "Can you collect where a skip would not fit?",
        answer: "Yes, wait and load works on narrow streets, shared drives, flats and anywhere a skip lorry cannot drop a skip. Tell us about parking restrictions when you book and we will plan around them.",
      },
      {
        question: "How much does wait and load cost?",
        answer: `Wait and load costs ${priceRangeText} depending on load size, with loading and disposal included. Itemised surcharges apply to mattresses, fridges and sofas, and these are listed in the pricing table above.`,
      },
      {
        question: "What happens to the waste?",
        answer: "It goes directly to licensed waste transfer facilities. As a registered carrier we are accountable for every load, which is why you can check our registration on the Environment Agency register.",
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "garden-clearance", anchor: "Garden clearance for soil, rubble and green waste", blurb: "Heavy garden and landscaping waste collected and priced clearly." },
      { slug: "house-clearance", anchor: "House clearance for whole homes", blurb: "Full and part house clearances, including probate." },
      { slug: "commercial-clearance", anchor: "Commercial clearance for business premises", blurb: "Shops, warehouses and units with waste transfer notes." },
    ],
  },
  cta: {
    heading: "Skip the skip.",
    subheading: "Send a photo, get a load price",
    body: "One photo tells us the load size. We collect across Windsor, Berkshire and the surrounding area, seven days a week.",
  },
};
