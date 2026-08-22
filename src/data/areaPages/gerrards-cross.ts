/**
 * /service-areas/gerrards-cross — content. Every local claim traces to research/gerrards-cross.md
 * (Census 2021 via Nomis for the Gerrards Cross ward E05013145; the Gerrards Cross Neighbourhood
 * Plan 2017–2040, Referendum Plan September 2025, which itself quotes the South Bucks Core
 * Strategy 2011, the AECOM Housing Needs Assessment May 2020 and the 2015 valuation list).
 *
 * Gerrards Cross shares Buckinghamshire Council with Beaconsfield. The Beaconsfield page already
 * carries the recycling-centre van permit, the two-bag DIY waste cap and the council's duty-of-care
 * advice with its £600 fixed penalty. This page must NOT restate them beyond a passing clause. Its
 * own material is the council tax band profile, the spare-room share, commuter parking on
 * residential streets and the town's own traffic evidence.
 *
 * Do not add: a drive time, response time or distance from the base (not verified), a ward-level
 * 65+ share (TS007A is not published for 2022 wards), the Buckinghamshire bulky-collection price or
 * lead time (not verified), any statement that the neighbourhood plan is adopted or made or any
 * reference to its referendum result, advice on planning, Green Belt, conservation areas or Tree
 * Preservation Orders, any suggestion that we fell or prune protected trees, named schools, shops,
 * offices or occupiers, house prices used as a selling line, or any reference to the 2005 tunnel
 * collapse or other local news events.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const gerrardsCross: AreaPageData = {
  slug: "gerrards-cross",
  meta: {
    title: `Rubbish Removal Gerrards Cross | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Gerrards Cross from ${fromPriceText} a load — house, probate, renovation and flat clearance across SL9, with a booked slot on commuter-parked streets. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Gerrards Cross — large family houses with full lofts and garages, renovation strip-outs, and flats near the station where a vehicle cannot sit for long. Priced by the load from photographs, with loading and licensed disposal included.`,
    image: img.garageStorage, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why do clearances here run to several loads?",
    capsule:
      "69.8% of households in the Gerrards Cross ward have two or more rooms more than they need, and 80.1% of the parish's 3,115 dwellings sit in council tax bands G and H against 44.1% across the old South Bucks district. Big houses, held a long time, fill up.",
    paragraphs: [
      "This is a town of large detached houses — 57.2% of the ward — that are owned rather than rented, with 39.1% of households owning outright and barely any council stock at all (0.4%). The town's own neighbourhood plan describes a relatively high proportion of retired residents, and at the 2021 Census 40.7% of people were economically inactive, retired or not seeking work. Houses like that come with a loft, a garage, a shed and thirty years of things put somewhere useful.",
      "Very little new gets built. The plan records 287 completions since 2010 against an allocation of at least 280 by 2026, a five-year housing land supply of just 2.7 years for the old district, and Green Belt preventing growth to the west and east. When a family wants more space here, the answer is usually a refurbishment or a replacement of what is already there — which is a strip-out, not a skip full of packaging.",
      `So we price by the load rather than by the item, from ${fromPriceText} a quarter load, quoted from photographs before anything is booked. We do the carrying, and the disposal is documented under a public waste carrier registration.`,
    ],
    image: img.loadedBulky, // <!-- REAL IMAGE PREFERRED -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Gerrards Cross?",
    capsule: `${costSentence} A garage and a loft together are usually a half load; a whole house with outbuildings is normally several.`,
    note: "Worth knowing before you compare: a four or five-bedroom house that has been lived in for decades is rarely one load, and quoting it as one is how a job ends up half finished. Send photographs of every room plus the loft hatch, the garage and anything at the bottom of the garden, and the number of loads is agreed before we arrive.",
  },
  services: {
    heading: "Clearance services in Gerrards Cross",
    capsule:
      "Large, long-held, under-occupied houses; refurbishment rather than new build; and a pocket of purpose-built flats near the station that is bigger than the town's reputation suggests.",
    items: [
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "57.2% of the ward is detached and 69.8% of households have two or more spare rooms — whole houses cleared room by room, with the loft, garage, shed and summerhouse in the same quote.",
      },
      {
        slug: "property-clearance",
        emphasis: "primary",
        line: "With 80.1% of parish homes in bands G and H and a land supply measured at 2.7 years, the work here is refurbishing what already exists — kitchens, bathrooms, flooring, fitted wardrobes and old bedroom furniture out before the trades come in.",
      },
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "18.2% of households live in purpose-built flats, mostly around the station, Packhorse Road and Bulstrode Way — stairs or a lift, shared entrances, and a stop that has to be arranged rather than assumed.",
      },
      {
        slug: "garden-clearance",
        emphasis: "secondary",
        line: "Deep plots on the Chilterns gravel terrace — green waste, prunings, old sheds, greenhouses and fencing. We clear cut material; anything covered by a Tree Preservation Order is a job for the council's consent and a tree surgeon.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "secondary",
        line: "20.2% of households rent privately and private renting in the town grew 67.7% between 2001 and 2011 — furniture, white goods and leftovers cleared to the check-out date.",
      },
      {
        slug: "wait-and-load",
        emphasis: "secondary",
        line: "Of 383 comments residents made about improving the town, 256 were about traffic and transport. On a street with no space to spare, a booked visit where we load and go is usually the practical shape.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "The town has seen recent development of larger offices, but at suite scale — desks, chairs, pedestals, cabinets and cabling rather than whole floors.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "supporting",
        line: "A shopping street rather than an industrial estate, so commercial work here means small premises, storerooms and fit-out waste, cleared around opening hours.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Gerrards Cross",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bin bags.",
    accessNote:
      "Gerrards Cross access note: tell us what the street is like on a weekday morning. The town's own plan records commuters driving in for the station and parking on residential roads to avoid the charges, so where the vehicle stands is worth agreeing in advance — and on a long drive with gates, the carry matters more than the postcode.",
  },
  access: {
    heading: "Collection access in Gerrards Cross",
    capsule:
      "Commuter-parked residential streets, two known pinch points and a town centre where 79% of residents call parking an important issue. We plan the stop before the day rather than on it.",
    points: [
      {
        icon: "users",
        title: "Commuters get there first",
        body: "The neighbourhood plan records people driving into Gerrards Cross for the station and parking on residential roads to avoid the charges, which it says makes parking worse for residents. Tell us the road and the time of day and we plan the stop around it instead of arriving and hoping.",
      },
      {
        icon: "clock",
        title: "East Common and the Tesco lights",
        body: "Those are the two pinch points the plan names, and of 383 comments residents made about improving the town, 256 were about traffic and transport. We book a timed slot and work to it, which is why the wait-and-load option gets used a lot here.",
      },
      {
        icon: "house",
        title: "Long drives, gates and gravel",
        body: "Most of the town is detached houses on their own plots, so the question is rarely whether we can park — it is the gate width, the state of the gravel and how far a wardrobe has to be carried. Send a photo of the frontage with the room photos.",
      },
      {
        icon: "building",
        title: "Flats with no loading area",
        body: "Nearly one household in five here is in a purpose-built flat, mostly near the station, Packhorse Road and Bulstrode Way, where the public car parks are for shoppers and commuters rather than for loading. We agree the standing position and the time before we come.",
      },
      {
        icon: "leaf",
        title: "Protected trees are not our job",
        body: "The town has a conservation area and the plan carries a policy on works affecting trees under a Tree Preservation Order. We take away green waste, prunings and cut material — felling or surgery on a protected tree needs the council's consent and a tree contractor, and we will say so rather than start.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, which anyone can look up on the public register before we load. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "What are Gerrards Cross homes like to clear?",
    capsule:
      "57.2% detached, 73.5% owner-occupied with 39.1% owning outright, and 69.8% of households holding two or more spare rooms (Census 2021) — in a parish where 80.1% of dwellings fall in bands G and H.",
    paragraphs: [
      "The clearance here is defined by space and by time. Households have room to store things and have had decades in which to do it, so the loft, the garage, the shed and at least one spare bedroom are usually all part of the job. Only 2.4% of households in the ward are overcrowded. That is the opposite of the towns down the M4, and it changes the quote: the constraint is volume, not access.",
      "Ownership shapes the rest. Just 0.4% of households rent from the council and 6.1% rent socially at all, while 73.5% own — so most instructions come from the family, an executor or the owner's solicitor rather than from a housing office. Papers, photographs and anything the family asks us to hold back are set aside before anything is loaded, and we are content to clear one room and leave the rest.",
      "Then there is the part of the town people forget: 18.2% of households live in purpose-built flats, and private renting grew by 67.7% between 2001 and 2011 according to the housing needs assessment the plan quotes. Those are small, timed jobs near the station — a very different day's work from a four-bedroom house on Bull Lane, at the same price per load.",
    ],
    scenarios: [
      {
        title: "A family house cleared for an estate",
        body: "Rooms, loft, garage and garden buildings emptied before a sale, with documents and keepsakes set aside first. We quote the loads from photographs and confirm the disposal in writing when it is finished.",
      },
      {
        title: "A refurbishment before the trades arrive",
        body: "Old kitchen units, a bathroom suite, fitted wardrobes, carpets and tired furniture taken away so work can start. It is priced by volume like everything else, and anything hazardous is flagged rather than loaded.",
      },
      {
        title: "A downsize with two spare rooms of storage",
        body: "Furniture and boxes kept in case they were needed, going from a large house to something smaller. You point at what goes, we leave what stays, and part loads start at a quarter.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Gerrards Cross",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that quotes the number of loads up front, works to a booked slot on a busy street, and puts the disposal in writing — no doorstep pricing and no surprises at the end.`,
    points: areaProofPoints(
      `Gerrards Cross, Fulmer and the Chalfont St Peter edge are part of our regular round from ${business.baseArea}, so a large house can be planned as more than one visit if that is what it needs.`,
    ),
    image: img.loadedCardboardVehicle,
  },
  serviceLinks: {
    intro:
      "All eight services run in Gerrards Cross at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Gerrards Cross rubbish clearance — frequently asked questions",
    intro: "Answers for the town, the Common, Fulmer and the Chalfont St Peter edge. Anything not covered here, send photos and ask.",
    items: [
      {
        question: "How much does rubbish removal cost in Gerrards Cross?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. The price is set by volume, so a large house costs what it costs in loads — not more because of the postcode.`,
      },
      {
        question: "Can you clear a whole house including the loft, garage and outbuildings?",
        answer: "Yes, and here that is the usual job — 69.8% of households in this ward have two or more spare rooms. Send photos of every room plus the loft hatch, the garage and anything at the bottom of the garden, and we quote the loads before we come.",
      },
      {
        question: "Our road is full of commuter cars — where will the vehicle go?",
        answer: "We agree the standing position with you in advance, which is exactly why the town's own plan flags station commuters parking on residential roads. A legal stop and a slightly longer carry beats circling the street on the morning.",
      },
      {
        question: "Do you clear flats near the station and off Packhorse Road?",
        answer: "Yes — nearly one household in five here is in a purpose-built flat. Tell us the floor, whether there is a lift and where a vehicle can stand, and the carry is priced into the load.",
      },
      {
        question: "Can you take the waste from a renovation or a strip-out?",
        answer: "Yes: old kitchen units, bathroom suites, fitted wardrobes, carpets and doors. We do not take asbestos or hazardous materials, and we say so straight away if something falls outside what a waste carrier may legally carry.",
      },
      {
        question: "Will you cut down or prune a tree?",
        answer: "No. We take away green waste, prunings and cut material, but felling or surgery — especially on a tree covered by a Tree Preservation Order — needs the council's consent and a tree contractor.",
      },
      {
        question: "Can you clear the shed, the greenhouse and the old fencing?",
        answer: "Yes, dismantled and taken as part of the load. Tell us roughly what they are made of, because panels, glass and concrete posts affect the weight more than the volume.",
      },
      {
        question: "We are downsizing — can you take only part of the house?",
        answer: "Yes. You point at what is going and we leave the rest, whether that is one room, the garage or everything except the furniture you are keeping.",
      },
      {
        question: "Do you clear rented properties at the end of a tenancy?",
        answer: "Yes, and it is a growing part of the work here — private renting in the town rose 67.7% between 2001 and 2011. Give us the check-out date and the slot is booked to it.",
      },
      {
        question: "Our house is in the conservation area — does that change anything?",
        answer: "Only how we work: hand-carrying past walls, gateposts and planting rather than manoeuvring beside them, agreed in advance. We clear contents and waste and do not advise on planning or conservation consent.",
      },
      {
        question: "Do you clear shops and offices in the town centre?",
        answer: "Yes — small premises, storerooms and office suites, cleared around opening hours rather than through them. There is no industrial estate here, so most commercial work is a van-sized job rather than a site clearance.",
      },
      {
        question: "Is Buckinghamshire Council's bulky collection the better option?",
        answer: "It depends entirely on what you have. The council will collect a booked list of bulky items left where the crew can reach them, and for three or four things at the front of a garage that may be all you need — ring them for the current price and the next available date, because we will not quote figures for a service that is not ours. What it will not do is empty a loft, take a dismantled kitchen or a shed, or work to a completion date. Taking it yourself is the third route, though a van or trailer needs a recycling centre permit booked before the visit.",
      },
      {
        question: "How do I check your waste carrier registration?",
        answer: `Look up ${reg} on the Environment Agency's public register, and ${business.name} on Companies House under number ${business.companyNumber}. Buckinghamshire Council's own advice is to check any clearance company is an authorised carrier before you let them load.`,
      },
      {
        question: "Where does everything go once it leaves the drive?",
        answer: "Straight to a licensed transfer station, booked in under our carrier registration and sorted there: timber, metal, cardboard and green waste separated for recycling, furniture in usable condition passed on rather than crushed. Electricals, fridges and mattresses are kept apart on the vehicle because they cannot go through the same stream. Responsibility for waste stays with whoever produced it until it reaches a licensed site, which is the whole reason the destination is worth asking about.",
      },
    ],
  },
  nearby: {
    intro: "We cover the Buckinghamshire towns around Gerrards Cross as well as the Berkshire side of the M25.",
  },
  cta: {
    heading: "Ready to clear your Gerrards Cross property?",
    subheading: "Send photos, get a price.",
    body: `A whole house before a sale, a loft and garage on a downsize, a strip-out before the builders or a flat near the station — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
