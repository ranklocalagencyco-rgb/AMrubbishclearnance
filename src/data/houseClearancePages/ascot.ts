/**
 * House Clearance Ascot — /service-areas/ascot/house-clearance
 *
 * Local claims trace to research/ascot.md: 44.9% of homes detached; 69.4% owner-occupied and
 * 35.0% owned outright; 10.7% of households hold a second address; neighbourhood plan policy
 * DG1.2 keeps new housing low-density and detached with frontages set back 10–15 m; Ascot has
 * no conservation areas; the town straddles RBWM and Bracknell Forest.
 *
 * Deliberate gaps (research/ascot.md section 17): no drive time or mileage, no wealth framing,
 * no conservation-area claim, no named private, gated or unadopted roads, no racecourse colour,
 * no claim that Ascot is an elderly town, no flood-risk copy.
 */
import type { HouseClearancePageData } from "./types";
import { img } from "../servicePages/images";
import {
  estateExpenseNote,
  hcProofPoints,
  basedInPoint,
  notAcceptedStandard,
  relatedLocalLinks,
  walkthroughNote,
} from "./shared";
import { fromPriceText } from "../pricing";

export const ascotHouseClearance: HouseClearancePageData = {
  slug: "ascot",
  meta: {
    title: `House Clearance Ascot from ${fromPriceText}`,
    description: `House clearance in Ascot from ${fromPriceText} a load. Licensed waste carrier for detached houses, lofts, garages and outbuildings, probate and pre-sale.`,
  },
  hero: {
    // meta.title carries the "from £130" SERP hook; the H1 must not, because this page is
    // priced after a survey. See src/data/pricesPage.ts.
    heading: "House Clearance Ascot",
    lead: "House clearances in Ascot are usually large ones: detached houses on generous plots, with lofts, garages and outbuildings that have been filling up for decades. We clear the whole property or one room at a time, as a licensed waste carrier working across Ascot, North Ascot, South Ascot and Sunninghill.",
    image: img.fullGarageBefore,
  },
  need: {
    heading: "When do you need a house clearance in Ascot?",
    capsule:
      "Most Ascot house clearances follow a change of hands: a long-held family home being sold, an estate being settled after a death, or a move to something smaller. Because 44.9% of homes here are detached, the volume in a single property is usually high.",
    paragraphs: [
      "Nearly half of Ascot's housing is detached, and the neighbourhood plan keeps new housing to the same low-density, detached pattern. That shows up in the clearance itself: a loft, a double garage, a shed or two and sometimes a workshop or summer house, all filled over years when there was always somewhere to put things. On most jobs here it is volume that sets the price, not access.",
      "Ascot also has a high level of outright ownership — 35.0% of households own with no mortgage against 69.4% owning overall — which usually means people who have been in the same house a long time. Downsizing out of one of those houses is rarely a weekend of sorting: decades of furniture, paperwork, garden equipment and things kept for later. We can clear in stages, room by room, or in one visit once the family has taken what it wants.",
      "Probate and inheritance clearances are the other constant. They are almost always organised by someone who does not live in the property — an executor, a son or daughter, or a solicitor's office instructing on the family's behalf — and Ascot has an unusually high number of households holding a second address (10.7%), so an empty house waiting on an estate is a normal situation here rather than an unusual one. That part of the job is set out in full further down this page.",
      "The last group is pre-sale. Houses get emptied before they go on the market, between exchange and completion, or after a sale to a buyer who intends to remodel. We work to the timetable the agent or solicitor has set and leave the property empty and brushed through, whether the next step is photographs, a valuation or handing over the keys.",
    ],
    image: img.flatPackFurniture,
  },
  pricing: {
    heading: "How much does house clearance cost in Ascot?",
    capsule:
      "House clearance in Ascot is quoted for the property, not read off a list. Send photographs of the rooms, the loft and the outbuildings, or ask us to come and look, and you get one fixed figure covering labour, loading, transport and licensed disposal.",
    typical:
      "A large detached house with a full loft and garage normally takes more than one load, which is exactly why we look before we price. The survey is free and there is no obligation to book.",
    note: estateExpenseNote,
  },
  included: {
    heading: "What is included in an Ascot house clearance",
    intro:
      "One price covers the carrying, the loading and the licensed disposal. These are the parts of an Ascot property people most often ask us to take on.",
    rows: [
      {
        item: "Whole-house contents",
        details:
          "Room by room through a detached house — reception rooms, bedrooms, kitchen, bathrooms and anything left in built-in cupboards or under the stairs.",
      },
      {
        item: "Outbuilding clearance",
        details:
          "Sheds, detached garages, summer houses, workshops and garden stores emptied at the same visit as the house. On larger plots this is often the biggest part of the load.",
      },
      {
        item: "Loft and eaves storage",
        details:
          "Boxes, cases and stored furniture brought down from loft hatches and eaves cupboards. We bring our own ladders and do the carrying.",
      },
      {
        item: "Furniture and beds",
        details:
          "Wardrobes, dining sets, sofas, bed frames and mattresses, dismantled where they will not come through a door or round a staircase.",
      },
      {
        item: "White goods and appliances",
        details:
          "Fridges, freezers, washing machines, ovens and dishwashers removed once they have been disconnected, and taken to a licensed facility.",
      },
      {
        item: "Carpets, curtains and floor coverings",
        details:
          "Lifted carpets, underlay, rugs, curtains and blinds — usually asked for when a house is being emptied for sale or refurbishment.",
      },
      {
        item: "Garage and garden equipment",
        details:
          "Mowers, tools, workbenches, garden furniture, planters and bicycles left in the garage or on the terrace.",
      },
      {
        item: "Electricals and small items",
        details:
          "Televisions, computers, lamps, cables and kitchen electricals, kept separate so they go down the right disposal route.",
      },
      {
        item: "Bagging and sorting on the day",
        details:
          "Loose contents are bagged by us. You do not have to box anything up or pre-sort before we arrive.",
      },
      {
        item: "Left clear and swept",
        details:
          "The property is left empty and brushed through, ready for photographs, a valuation, a builder or a handover of keys.",
      },
    ],
    notAccepted: notAcceptedStandard,
  },
  probate: {
    heading: "Probate and bereavement house clearance in Ascot",
    capsule:
      "Clearing a parent's or relative's house is not the same job as clearing your own. We work at whatever pace the family needs, and nothing leaves the property until you have told us what stays.",
    paragraphs: [
      "Most probate clearances in Ascot are arranged by someone acting for an estate rather than by whoever lived in the house — an executor, a family member living elsewhere, or a solicitor's office coordinating on their behalf. That is straightforward for us: we can quote from photographs, arrange the day with a key-holder, and keep everything in writing so it can go into the estate's records.",
      "There is no fixed order this has to follow. Some families ask us to wait until probate is granted; others want a house cleared sooner because it is standing empty. If any of the timing depends on the estate, your solicitor is the right person to confirm what can be removed and when, and we will fit around whatever they advise.",
      "Anything that looks personal or valuable — paperwork, photographs, jewellery, documents — is set aside rather than loaded, and handed back to the family or the executor. If there are items you think should be looked at by a valuer or an auction house first, point them out beforehand and we will leave them exactly where they are.",
      "If you are not ready to book anything yet, that is fine. You can send photographs whenever it suits and keep the price on file until the family has decided what it wants to do.",
    ],
    points: [
      "We work to the family's timetable, before or after probate is granted.",
      "Nothing is removed until you have identified what is being kept.",
      "Documents, photographs and personal effects are set aside and handed back.",
      "Key access can be arranged if nobody is able to be at the property.",
      "A written quote and a licensed carrier registration the executor can check.",
    ],
    cta: { label: "Talk to us when you are ready", href: "/contact" },
  },
  process: {
    heading: "How a house clearance in Ascot works",
    intro:
      "The same three steps as every job we do, with one difference: on a whole-house clearance we agree the order of the rooms with you before anyone starts carrying.",
    accessNote: `Most Ascot houses have room to park at the property, so we can load straight from the door rather than working around a time limit on the road. Tell us in advance if there are gates, an entry code or a shared access road, and include the garage, shed or loft in your photographs so the load size is right first time. ${walkthroughNote}`,
  },
  access: {
    heading: "What affects access for a house clearance in Ascot?",
    capsule:
      "Ascot clearances are rarely held up by parking. What changes the day is distance — from the front door to where the vehicle can stand, and from the loft or the far end of the garden to the front door.",
    points: [
      {
        icon: "truck",
        title: "Off-road parking is the norm",
        body: "Most houses here have a driveway, so the vehicle can usually stand at the property for the whole clearance instead of on the road. That removes the permit and time-limit problem town-centre jobs have and lets a large clearance run as one continuous day.",
      },
      {
        icon: "map-pin",
        title: "Long approaches and carry distance",
        body: "Neighbourhood-plan policy keeps houses set back from the road, typically 10 to 15 metres, and some drives run further than that. Tell us roughly how far it is from the door to where a vehicle can turn — that distance, not the number of rooms, is what changes the time on site.",
      },
      {
        icon: "shield-check",
        title: "Gates, codes and shared access roads",
        body: "Where a property sits behind gates or is reached by a private or shared drive, we need the code, the fob or the name to give before the day. If a management company or a residents' arrangement controls the entrance, say so and we will confirm what they need from us in advance.",
      },
      {
        icon: "house",
        title: "Outbuildings are part of the job",
        body: "Garages, sheds, summer houses and workshops are the easiest part of an Ascot clearance to underestimate, and often the fullest. Photograph them alongside the house so the quote covers the whole property rather than the rooms alone.",
      },
      {
        icon: "package",
        title: "Lofts, eaves and cellars",
        body: "Boxed loft storage in a large detached house can amount to a load on its own, and eaves cupboards hide more than people expect. We bring ladders and do the carrying — we only need to know it is there before we quote.",
      },
      {
        icon: "clipboard-check",
        title: "Surfaces, gravel and landscaping",
        body: "Gravel drives, block paving, lawns and planting all affect where we put a heavy vehicle and how we barrow the load out. If part of the drive should not be driven on, tell us and we will work from the nearest hard standing instead.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after an Ascot house clearance",
    intro:
      "Real photographs from our own jobs only. We do not use stock or generated images to show work we have done.",
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Ascot",
    capsule:
      "A house clearance puts strangers inside a family home and makes you legally responsible for where the contents end up. Both of those are worth checking before you book anyone.",
    points: hcProofPoints(
      basedInPoint(
        "We cover Ascot, North Ascot, South Ascot and Sunninghill from our base in Datchet, and we work across both councils the town sits in, so a clearance here is routine local work.",
      ),
    ),
    image: img.loadedBulky,
  },
  faq: {
    heading: "House clearance in Ascot — frequently asked questions",
    intro: "Cost, access and probate questions we are asked most often about Ascot properties.",
    items: [
      {
        question: "How much does it cost to clear a large detached house in Ascot?",
        answer:
          "There is no fixed price for an Ascot house clearance, because no two houses hold the same amount. We quote each one after a free walkthrough or from your photographs, and the figure covers labour, loading, transport and licensed disposal. A large detached house with a full loft and garage usually takes more than one load, so we price the whole property before anyone starts rather than quoting a room and adding to it later.",
      },
      {
        question: "Do you clear garages, sheds and summer houses as well as the house?",
        answer:
          "Yes, and on Ascot properties they are often the bigger half of the job. Include them in your photographs so the quote covers the outbuildings rather than the house alone.",
      },
      {
        question: "Can you reach a house on a private or gated road?",
        answer:
          "Usually yes, as long as we have the gate code, fob or the name to give at the entrance before the day. Where access is controlled by a management company or a shared arrangement between residents, tell us and we will confirm what they need from us in advance.",
      },
      {
        question: "I am the executor — when can the house be cleared?",
        answer:
          "That depends on the estate rather than on us, so speak to your solicitor about what can be removed and at what stage. Once you have that answer we can work either before or after probate is granted, and we will hold to whatever date the family agrees.",
      },
      {
        question: "What happens to antiques or items that might be valuable?",
        answer:
          "We do not value, buy or sell anything we clear. If you think something may be worth selling, point it out before the day and we will leave it where it is so a valuer, an auction house or the family can look at it first.",
      },
      {
        question: "Can you clear the house if I live abroad or a long way from Ascot?",
        answer:
          "Yes — a quote from photographs and a key from a neighbour, agent or family member is enough, and you do not need to be there on the day. We agree in advance exactly what is going and what is staying, and confirm it in writing.",
      },
      {
        question: "Do you take carpets, curtains and light fittings before a sale?",
        answer:
          "Carpets, underlay, curtains, blinds and free-standing fittings all come out with the rest of the contents. Anything wired in or fixed to the fabric of the house should be dealt with by an electrician or builder rather than by us.",
      },
      {
        question: "Can you clear a house that is about to be renovated or rebuilt?",
        answer:
          "We clear the contents and loose fittings so a builder can start, but we are not a demolition contractor and we do not remove structure. Tell us if there is rubble or soil involved, because that is priced differently from household contents.",
      },
      {
        question: "Can a clearance happen between exchange and completion?",
        answer:
          "Yes, and it is one of the more common requests here — we book the date around the completion day and leave the property empty and swept. Give us as much notice as you can so the whole property can be done in one visit rather than split across two.",
      },
    ],
  },
  related: {
    heading: "Related services and areas",
    intro:
      "House clearance is one part of what we do in Ascot. These pages cover the rest, and the same service in the towns either side.",
    items: relatedLocalLinks("ascot"),
  },
  cta: {
    heading: "Need a house clearance in Ascot?",
    subheading: "Send photos, get a price.",
    body: "Tell us what is in the house, the garage and the loft and we will price the whole property. Free quotations, licensed disposal, and no obligation to book.",
  },
};

export default ascotHouseClearance;
