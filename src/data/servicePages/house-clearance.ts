import type { ServicePageData } from "./types";
import { img } from "./images";
import { pairs } from "../gallery";
import { areaLinks, standardProcess, standardProofPoints, notAcceptedStandard, reg } from "./shared";
import { business } from "../business";
import { fromPriceText } from "../pricing";

export const houseClearance: ServicePageData = {
  slug: "house-clearance",
  meta: {
    title: `House Clearance Windsor from ${fromPriceText}`,
    description: `Licensed house clearance in Windsor and Berkshire from ${fromPriceText} a quarter load. Full, part and probate clearances, 7 days. Send photos for a free quote.`,
  },
  hero: {
    eyebrow: "House clearance · Windsor and Berkshire",
    heading: "House Clearance Windsor",
    lead: "Full and part house clearances across Windsor, Berkshire and around 30 miles beyond, carried out by a licensed, insured local team. We do the lifting, the loading and the responsible disposal, whether you are clearing one room or a whole home.",
    priceAnchor: "Free quotes, fixed before we start",
    image: img.residentialRefurbBefore,
  },
  need: {
    heading: "When do you need a house clearance?",
    capsule:
      "Most house clearances follow a bereavement, a move into care, downsizing or a sale. The executor or family instructs a licensed clearance company, which removes everything that is not being kept and disposes of it legally, with valuables and paperwork set aside first.",
    paragraphs: [
      "A full house clearance covers every room, including the loft, garage and shed: furniture, white goods, carpets, and boxes and bags of general contents. A part clearance might be a single room, a garage or the bulky items a removal firm will not take. Either way, you tell us what stays and we clear the rest.",
      "If the property belonged to someone who has died, you do not have to make every decision before we arrive. Many families ask us to work room by room, setting aside photographs, documents and anything of value so it can be returned to the executor. We are used to working with key access when relatives live elsewhere.",
      "As a guide, a one-bedroom property is usually a single load and a three-bedroom house often needs more than one, depending on how much is inside and how easy the access is. We plan the day around that with you beforehand.",
    ],
    image: img.houseWorkerAi,
  },
  pricing: {
    heading: "How much does house clearance cost?",
    capsule:
      "A house clearance is quoted for the house, not read off a list. Send photos of each room, the loft, the garage and the shed, or ask for a free walk-round, and you get one fixed figure covering labour, loading, transport and licensed disposal.",
    variant: "standard",
    typical:
      "A one-bedroom property is usually a single load; a three-bedroom house normally needs more than one. That is why we look before we price — it costs you nothing and it is the only way to give you a figure that holds.",
    note: "Photos are enough for most houses. If it is easier, we will come and walk round — free, and with no obligation to book.",
  },
  included: {
    heading: "What is included in a house clearance?",
    intro: "Everything below is carried out, loaded and disposed of by us. Tell us what is staying and we work around it.",
    rows: [
      { item: "Furniture", details: "Sofas, beds, wardrobes, tables, chairs and chests of drawers, dismantled where needed to get them out." },
      { item: "Mattresses", details: "Single, double, queen and king mattresses. An itemised surcharge applies, listed on our price list." },
      { item: "White goods", details: "Fridges, freezers, washing machines, cookers and dishwashers, with the fridge and freezer surcharge shown on our price list." },
      { item: "Carpets and flooring", details: "Lifted carpets, underlay and loose laminate." },
      { item: "Boxes, bags and general contents", details: "Kitchenware, books, clothing, bric-a-brac and bagged household waste." },
      { item: "Loft, garage and shed contents", details: "Stored items, tools, bikes and garden equipment." },
      { item: "Electricals", details: "Televisions, computers and small appliances, disposed of legally as electrical waste." },
      { item: "Left clear and tidy", details: "Rooms are left clear for the agent, buyer or landlord. A final sweep is part of the job." },
    ],
    notAccepted: notAcceptedStandard,
  },
  process: {
    heading: "How does a house clearance work?",
    intro: "Three steps from first message to an empty property.",
    steps: standardProcess,
  },
  beforeAfter: {
    heading: "Before and after",
    intro:
      "Real photographs from one of our own house clearances — the same kitchen before we started and after the loose contents and rubbish were removed. We never use stock or AI imagery in this section.",
    pair: pairs.kitchen,
  },
  sensitive: {
    heading: "House clearance after a bereavement",
    paragraphs: [
      "Clearing a family home after someone has died is rarely just a practical job. We work at the pace you set, whether that means clearing everything in one visit or coming back once the family has been through the rooms.",
      "Anything that looks personal or valuable, such as photographs, paperwork, jewellery or cash, is set aside and handed to you or the executor rather than loaded. If you are unsure what can be removed before probate is granted, your solicitor can advise on timing; we simply fit around it.",
    ],
    points: [
      "Key access arranged with executors, solicitors or neighbours",
      "Valuables and documents set aside and returned",
      "Room by room, or the whole property in one visit",
      "No pressure on timing and no hard sell",
    ],
    cta: { label: "Talk to us about your situation", href: "/contact" },
  },
  why: {
    heading: "Why choose AM Rubbish Clearance",
    accent: "for a house clearance?",
    capsule: `Because you can check everything we say. Our waste carrier registration ${reg} is on the Environment Agency public register, we are insured, and our prices are published on this page before you call.`,
    points: standardProofPoints,
    dutyOfCare: true,
    image: img.householdItems,
  },
  areas: {
    heading: "House clearance across Windsor and Berkshire",
    intro: `We are based in ${business.baseArea}, next to Windsor, and cover roughly 30 miles in every direction. These towns have their own house clearance pages:`,
    links: areaLinks(["ascot", "beaconsfield", "maidenhead"], true),
  },
  faq: {
    heading: "House clearance questions",
    intro: "Straight answers to the questions we are asked most. If yours is not here, call or message us.",
    items: [
      {
        question: "How much does house clearance cost in Windsor?",
        answer:
          "There is no fixed price for a house clearance, because no two houses hold the same amount. We quote each one individually from photos or a free walk-round, and the figure covers labour, loading, transport and licensed disposal. A one-bedroom property is usually a single load; a three-bedroom house normally needs more than one. Only our wait and load service is sold at a published price, because it is sold by the load.",
      },
      {
        question: "How long does it take to clear a house?",
        answer: "It depends on how much is coming out. A single room or a garage is often a couple of hours; a full house that needs several loads is usually planned as a day. Volume, stairs and parking all change the pace, so we confirm the timing in writing when we quote.",
        confirm: true,
      },
      {
        question: "Who clears a house after someone dies?",
        answer: "The executor or the family usually instructs a licensed clearance company once they have decided what is being kept. We remove the rest, dispose of it legally and return anything personal or valuable that we find.",
      },
      {
        question: "Who pays for house clearance after a death?",
        answer: "House clearance is normally treated as an estate expense, paid from the estate before anything is distributed to beneficiaries. This is general information rather than legal advice, so confirm the position with the solicitor handling the estate.",
      },
      {
        question: "Can a house be cleared before probate is granted?",
        answer: "Often some clearing can begin, but valuables and documents should be secured first and the timing depends on the estate. Speak to your solicitor about what can be removed and when; we will fit around whatever they advise.",
      },
      {
        question: "Do I need to be there during the clearance?",
        answer: "No, arranged access is fine and many probate clearances are done with a key left with a neighbour, agent or solicitor. We confirm what is staying before we start and send you a message when the property is clear.",
      },
      {
        question: "What happens to the items you remove?",
        answer: "Everything we remove goes to licensed waste facilities. Nothing is fly-tipped or passed to an unlicensed third party, and you can check our carrier registration on the Environment Agency register.",
      },
      {
        question: "What can you not take?",
        answer: "We cannot take hazardous waste such as asbestos, paint and other liquids, gas bottles, chemicals or clinical waste. Ask when you send your photos if you are unsure and we will tell you before we quote.",
        confirm: true,
      },
      {
        question: "Is house clearance cheaper than hiring a skip?",
        answer: "For a clearance where labour is included, usually yes once you count the skip permit, the hire period and your own time loading it. Our prices include the carrying and loading, and the vehicle leaves the same visit.",
      },
      {
        question: "Do you handle valuables and documents found during clearance?",
        answer: "Yes, anything that looks personal or valuable is set aside rather than loaded and handed back to the owner or executor. Tell us beforehand if there is something specific you are looking for.",
      },
    ],
  },
  related: {
    heading: "Related clearance services",
    items: [
      { slug: "property-clearance", anchor: "Property clearance for executors and solicitors", blurb: "Whole-property clearances instructed by executors, solicitors and estate agents." },
      { slug: "flat-clearance", anchor: "Flat clearance with lift and stair access", blurb: "Apartments and maisonettes, including upper floors and shared entrances." },
      { slug: "garden-clearance", anchor: "Garden clearance and green waste removal", blurb: "Sheds, fencing, soil and overgrowth cleared alongside the house." },
    ],
  },
  cta: {
    heading: "Tell us what needs clearing.",
    subheading: "Send photos, get a price",
    body: "A few photos of each room are enough for a firm quote. Seven days a week across Windsor, Berkshire and the surrounding area.",
  },
};
