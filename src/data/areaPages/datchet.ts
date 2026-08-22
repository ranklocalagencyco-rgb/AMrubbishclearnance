/**
 * /service-areas/datchet — content. Every local claim traces to research/datchet.md
 * (Census 2021 via Nomis for the Datchet, Horton & Wraysbury ward; the Datchet Neighbourhood Plan
 * 2022–2033 local context chapter; the Royal Borough's Stafferton Way recycling-centre page;
 * Slough Borough Council's Chalvey access-requirements page; the Environment Agency's Datchet to
 * Hythe End Flood Improvement Measures engagement pages; the Royal Borough's Datchet Barrel Arch
 * works notice).
 *
 * This is the village the business works from, and it shares the Royal Borough with Ascot and
 * Maidenhead. The Ascot page already carries the large-item bands and the Longshot Lane
 * comparison; the Maidenhead page already carries the Stafferton Way van permit, the 2.1 m
 * barrier and the bulky-collection exclusions. This page must NOT restate either. Its own
 * material is the two-recycling-centre trap, the construction-waste refusal, the 80–85% flood
 * zone, the barrel arch and the level crossings.
 *
 * Do not add: a drive time, response time or "minutes away" claim (being based here is a fact,
 * speed is not), a ward-level 65+ share (TS007A is not published for 2022 wards), the Royal
 * Borough garden-waste price (not verified), named occupiers at Ditton Park, Riding Court or the
 * Portland Business Centre, any claim of a relationship with the Royal Borough, Slough Borough
 * Council or the Environment Agency, any statement that the Datchet to Hythe End options, funding
 * or timing are decided, any handling of contaminated flood waste, hazardous waste or asbestos,
 * advice on listed buildings, planning, Green Belt or flood insurance, or Windsor tourism framing.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const datchet: AreaPageData = {
  slug: "datchet",
  meta: {
    title: `Rubbish Removal Datchet | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Datchet from ${fromPriceText} a load — house, garage, garden and strip-out clearance across Datchet, Horton and Wraysbury. This is the village we work from. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Datchet — long-held family houses with full lofts and garages, refits and flood repairs, and short planned visits on the older village streets. This is the village we work from, priced by the load with loading and disposal included.`,
    image: img.beforeGarage, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why is it so hard to shift waste yourself in Datchet?",
    capsule:
      "Two recycling centres are open to a Datchet household and neither of them will take a van. Chalvey admits Royal Borough residents but bans vans and pickups behind a 1.7-metre barrier, and the borough's own site is at the far end of the borough in Maidenhead.",
    paragraphs: [
      "Stafferton Way is the Royal Borough's household waste and recycling centre, and it is for Royal Borough residents only — an Advantage Card, or photo ID with a council tax statement or utility bill, gets you in. From October to March the last entry is 4.15pm, and a van or commercial-type vehicle needs a permit for every single visit. Chalvey is closer, and Slough does let Royal Borough residents use it, but the entrance barrier is 1.7 metres and vans and pickup trucks are not permitted at all.",
      "The bigger problem is what Stafferton Way cannot take under any circumstances: demolition and construction waste, along with UPVC windows and frames, loft insulation, oils and car tyres. A Datchet bathroom, a stripped-out kitchen or a ripped-up floor has no self-service route anywhere in the borough — which is a large part of why refit and repair waste ends up with a licensed carrier here.",
      `So we price by the load instead, from ${fromPriceText} a quarter load, quoted from photographs before anything is booked. We load it, we carry it, and the disposal is documented — no permits, no barriers and no wasted trip across the borough.`,
    ],
    image: img.houseWorkerAi, // <!-- AI ACCEPTABLE -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Datchet?",
    capsule: `${costSentence} A loft, a garage and a spare room are quoted together as loads, not counted item by item.`,
    note: "Worth knowing before you compare: the borough's only recycling centre refuses demolition and construction waste outright, drops to a 4.15pm last entry from October to March, and needs a permit for every van visit — and the nearer site at Chalvey will not admit a van or a pickup at all. For anything beyond a car boot, a load price is usually the only route that actually works from Datchet.",
  },
  services: {
    heading: "Clearance services in Datchet",
    capsule:
      "A settled village of large, long-held houses on ground that mostly sits in a flood zone — so the work here is whole houses, strip-outs and short planned visits on streets with nowhere to park.",
    items: [
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "45.6% of homes in the Datchet, Horton and Wraysbury ward are detached and 54.4% of households have two or more spare rooms — cleared room by room with the loft, garage and outbuildings in the same quote.",
      },
      {
        slug: "property-clearance",
        emphasis: "primary",
        line: "Kitchens, bathrooms, flooring and doors from a refit or a flood repair — the exact waste stream the borough's recycling centre cannot accept under any circumstances.",
      },
      {
        slug: "wait-and-load",
        emphasis: "primary",
        line: "Two level crossings west of the station close up to four times an hour and the older streets have no off-street parking, so we book a slot, load what you point at and clear the space again.",
      },
      {
        slug: "garden-clearance",
        emphasis: "secondary",
        line: "Sheds, greenhouses, fence runs and turf from the large plots — and the slabs, hardcore and old fencing that come out when a Victorian front garden is turned into parking.",
      },
      {
        slug: "flat-clearance",
        emphasis: "secondary",
        line: "12.1% of households are in purpose-built flats and 2.9% in converted or shared houses, mostly close to the village centre — narrow stairs, shared entrances and a short window outside.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "secondary",
        line: "Units and small premises around The Green, Riding Court, Ditton Park and Horton Road, cleared around their own access hours rather than ours.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "supporting",
        line: "17.1% of households rent privately and most of them rent houses, so tenancy work here is steady rather than constant — furniture, white goods and whatever was left behind.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "2,259 residents commute out of the village each day against 1,134 coming in, so office jobs are usually a suite in a business centre — desks, chairs, pedestals and cabling.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Datchet",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bin bags.",
    accessNote:
      "Datchet access note: tell us where a vehicle can stand. The two level crossings immediately west of the station close up to four times an hour and cause long tail-backs, and many of the older village properties have no off-street parking at all, so village-centre work is planned as a short, timed visit rather than a day on the street.",
  },
  access: {
    heading: "Collection access in Datchet",
    capsule:
      "Level crossings, a conservation-area street plan and two recycling centres that between them will not admit a working vehicle. We know these roads — tell us the address and we plan the stop before the day.",
    points: [
      {
        icon: "truck",
        title: "Neither tip will take a van",
        body: "Chalvey is open to Royal Borough residents as well as Slough ones, but its entrance barrier is 1.7 metres and vans and pickup trucks are not permitted; trailers are capped at 1.5m by 0.91m. Stafferton Way in Maidenhead needs a permit for every van or commercial-vehicle visit and has its own 2.1-metre barrier. That is the whole reason DIY disposal from Datchet is harder than it looks.",
      },
      {
        icon: "alert-triangle",
        title: "The tip will not take your bathroom",
        body: "Stafferton Way cannot accept demolition and construction waste under any circumstances, and the same list rules out UPVC windows and frames, loft insulation, oils and car tyres. From October to March the last entry is 4.15pm, so a winter weekend of clearing is shorter than most people plan for.",
      },
      {
        icon: "clock",
        title: "Four closures an hour",
        body: "Two level crossings sit immediately west of Datchet station on the routes towards Windsor, and the Neighbourhood Plan records them closing up to four times an hour with long tail-backs behind them. We plan around that rather than sitting in it, which is why village jobs are booked as timed visits.",
      },
      {
        icon: "house",
        title: "Victorian streets with nowhere to park",
        body: "The plan records Victorian properties without off-street parking and the resulting pressure to convert front gardens, and notes traffic vibration damaging a Grade II listed Georgian wall on London Road. Tell us the frontage and we agree where the vehicle stands before we arrive.",
      },
      {
        icon: "map-pin",
        title: "A conservation area with 38 listed structures",
        body: "The Conservation Area was designated in 1995 and the village has 38 Grade II listed structures, many inside it. We work around walls, gateposts, verges and narrow gateways rather than through them, and we say up front if something needs to come out by hand.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, and you can check it on the public register before we load. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "What are Datchet's homes like to clear?",
    capsule:
      "45.6% detached, 71.4% owner-occupied and 54.4% of households with two or more spare rooms (Census 2021) — on ground where roughly 80 to 85% of the village is designated Flood Zone 2 or 3.",
    paragraphs: [
      "Datchet barely changes. Between 2016/17 and 2018/19 the village recorded 63 housing completions for a net addition of three dwellings, with Green Belt and flood zones between them limiting where anything new can go. The Neighbourhood Plan puts 60% of the stock as detached or semi-detached and records the commonest household as a single person of retirement age (20% at the 2011 Census). A village that settled decades ago and stayed put is a village with full lofts, full garages and spare rooms used for storage.",
      "That is why the clearances here are rarely one room. A three-bedroom house with a garage is usually more than one load; a larger house with a loft, a garage and outbuildings is usually several. Papers, photographs and anything the family wants kept are set aside first, and the rest is quoted by volume rather than counted as items.",
      "The other half of the work is water. Roughly 80 to 85% of Datchet is designated Flood Zone 2 or 3 — a constraint the Neighbourhood Plan says significantly limits development. The Datchet to Hythe End Flood Improvement Measures, run by the Environment Agency with the Royal Borough, are still choosing between flood walls and embankments and a flood relief channel for the Datchet, Horton, Wraysbury and Old Windsor area, and beneath the village the Victorian Datchet Barrel Arch was silted to a third of its capacity before it was cleared out. Emptied ground floors, cleared garages and stripped-out repairs are ordinary work in this village.",
    ],
    scenarios: [
      {
        title: "A long-held house near The Green cleared for an estate",
        body: "An executor needs a family home emptied before it is sold — rooms, loft, garage and shed. We set aside documents and anything the family asks us to keep, clear the rest by the load, and confirm the disposal in writing when it is done.",
      },
      {
        title: "A downsize with two spare rooms of storage",
        body: "Furniture, boxes and forty years of things kept in case they were needed, going from a four-bedroom house to somewhere smaller. We take what you point at and leave what you are keeping — there is no minimum and no obligation to clear the whole house.",
      },
      {
        title: "A ground floor stripped out after water damage",
        body: "Flooring, damaged units and ruined furniture cleared so repairs can start, plus the strip-out waste the recycling centre will not accept. Anything contaminated or hazardous is not ours to handle and we say so straight away.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Datchet",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) working from this village — with a published registration, a price by the load and a straight answer about what the local tips will and will not take.`,
    points: areaProofPoints(
      `Datchet is our own village. ${business.name} works from here, so Datchet, Horton and Wraysbury are home ground rather than the edge of a coverage map.`,
    ),
    image: img.cardboardItems,
  },
  serviceLinks: {
    intro:
      "All eight services run in Datchet at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Datchet rubbish clearance — frequently asked questions",
    intro: "Answers for the village, Datchet Common, Horton and Wraysbury. Anything not covered here, send photos and ask.",
    items: [
      {
        question: "Are you actually based in Datchet?",
        answer: `Yes — this is the village ${business.name} works from, and the company is on the Companies House register under number ${business.companyNumber}. It does not change the price, which is set by the load, but it does mean we already know the streets, the crossings and the parking.`,
      },
      {
        question: "How much does rubbish removal cost in Datchet?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A single room or a flood-damaged ground floor is often a half load; a whole house with a loft, a garage and outbuildings is usually several.`,
      },
      {
        question: "Can I just take my own waste to a recycling centre?",
        answer: "Only in a car, realistically. Chalvey lets Royal Borough residents in but does not permit vans or pickup trucks and has a 1.7-metre barrier, and Stafferton Way in Maidenhead needs a permit for every van visit plus proof that you live in the borough.",
      },
      {
        question: "Where do I take a bathroom suite or building waste from a refit?",
        answer: "Not to Stafferton Way — it cannot accept demolition and construction waste under any circumstances, along with UPVC windows and frames, loft insulation and oils. That waste has to go with a licensed carrier, and it is priced here by the load like everything else.",
      },
      {
        question: "Do the level crossings hold up a collection?",
        answer: "They can — the two crossings west of the station close up to four times an hour and the tail-backs are long. We plan the approach and the timing around them, which is why village work is booked as a short, timed visit.",
      },
      {
        question: "Our street has no off-street parking — where will the vehicle go?",
        answer: "Tell us the frontage and we agree the standing position before the day, rather than working it out on the doorstep. The village centre is a conservation area with narrow gateways and listed walls, so a shorter carry and a legal stop beat parking closer.",
      },
      {
        question: "Can you clear a ground floor after flooding?",
        answer: "We take the contents and the strip-out waste — furniture, flooring, damaged units and general household items — so the repairs can begin. We do not handle contaminated or hazardous waste, and we will tell you immediately if something falls outside what a waste carrier can legally take.",
      },
      {
        question: "Can you clear a whole house including the loft and the garage?",
        answer: "Yes, and in Datchet that is the normal shape of the job — 54.4% of households here have two or more spare rooms. Send photos of every room plus the loft hatch, the garage and any outbuildings, and we quote the number of loads rather than guessing on arrival.",
      },
      {
        question: "We are downsizing — can you take only part of the house?",
        answer: "Yes. You point at what is going and we leave the rest, whether that is one room, the garage or everything except the furniture you are taking with you. Part loads are priced from a quarter, so a small job stays a small price.",
      },
      {
        question: "Our house is listed or in the conservation area — is that a problem?",
        answer: "No, but it changes how we work: hand-carrying past gateposts and walls rather than manoeuvring beside them, and agreeing the route in advance. We clear contents and waste — we do not give advice on listed buildings or planning.",
      },
      {
        question: "Do you clear business units off Horton Road?",
        answer: "Yes — units, workshops, storage and small offices around The Green, Riding Court, Ditton Park and Horton Road. Those premises run to their own access hours, so we book the slot with the site as well as with you.",
      },
      {
        question: "How do I check your waste carrier registration?",
        answer: `Look up ${reg} on the Environment Agency's public register, and the company on Companies House. Being local is not a substitute for being licensed — check both before you book anyone.`,
      },
    ],
  },
  nearby: {
    intro: "We cover the towns and villages along the Thames either side of Datchet.",
  },
  cta: {
    heading: "Ready to clear your Datchet property?",
    subheading: "Send photos, get a price.",
    body: `A whole house before sale, a garage and loft on a downsize, a strip-out the tip will not take or a unit off Horton Road — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
