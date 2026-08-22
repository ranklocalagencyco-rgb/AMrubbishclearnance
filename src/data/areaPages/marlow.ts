/**
 * /service-areas/marlow — content. Every local claim traces to research/marlow.md
 * (Census 2021 via Nomis for the Marlow and Flackwell Heath, Little Marlow & Marlow South East
 * wards; Buckinghamshire Council bulky-waste, recycling-centre, waste-permit, car-park and Newt
 * Ditch flood-scheme pages; the council's Marlow Historic Towns Assessment; local press on the
 * Marlow Bridge weight restriction).
 *
 * Marlow and Beaconsfield share one unitary authority, so the bulky tiers, DIY charges and
 * permit scheme are identical. This page leads with the facts Beaconsfield does not have — the
 * bridge, the river, the Newt Ditch roads, Fieldhouse Lane and the Clay Lane site inside SL7 —
 * and must never reuse Beaconsfield's phrasing of the shared council facts.
 *
 * Do not add: a distance or drive time from the base (not verified), a ward-level 65+ share
 * (TS007A is not published for 2022 wards), a claim that cameras enforce the bridge weight
 * limit (the council confirmed the powers are not available), named occupiers of Globe Business
 * Park, any handling of contaminated flood waste, hazardous waste or asbestos, advice on listed
 * buildings or flood insurance, or regatta/restaurant/"picturesque"/"affluent" framing.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const marlow: AreaPageData = {
  slug: "marlow",
  meta: {
    title: `Rubbish Removal Marlow | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Marlow from ${fromPriceText} a load — house and garden clearance, sheds, refits and business units across Marlow, Marlow Bottom and Little Marlow. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Marlow — family houses and long-held homes near the river, big gardens and outbuildings at Marlow Bottom and Little Marlow, and units on Fieldhouse Lane. Licensed carrier, priced by the load with loading and disposal included.`,
    image: img.gardenRenovation, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why are Marlow clearances usually bigger than they look?",
    capsule:
      "58.4% of Marlow households have two or more rooms more than they need, and 40.9% own their home outright (Census 2021). Decades in the same house, with a garage, a loft and a shed, adds up to more loads than most people expect.",
    paragraphs: [
      "Marlow is a town of large, settled, owner-occupied homes: 34.6% detached, 72.6% owned and just 3.2% overcrowded. That combination — space to store things and no reason to move — is what produces whole-house clearances rather than single-item collections. The trigger is usually a sale, a downsize or an estate, and the volume is in the parts of the house nobody has emptied for twenty years.",
      "Outside is the other half of the work. Plots here are generous and back onto the river, the fields or the woods at Marlow Bottom, so sheds, greenhouses, fence runs, decking and turf come out alongside the house. At the recycling centre a whole shed is charged at £25.20 and a 25-litre bag of rubble or a fence panel at £4.20 each, which is why a garden reset is normally cheaper cleared by the load.",
      `Then there is the town itself: independent shops on the High Street with flats above them, and business units on Fieldhouse Lane with full-height loading doors. Everything is priced from the same table, from ${fromPriceText} a quarter load, and quoted from photos before we book.`,
    ],
    image: img.gardenWorkersAi, // <!-- AI ACCEPTABLE -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Marlow?",
    capsule: `${costSentence} A garage, a loft and a shed are quoted together as loads, not counted as items.`,
    note: "Buckinghamshire's bulky collection stops at nine items — £65 for one to three, £130 for four to six, £195 for seven to nine — everything out by 6am where the bins go, and the council states it cannot enter your property to collect. Bathroom suites, building materials, tyres and asbestos are excluded outright.",
  },
  services: {
    heading: "Clearance services in Marlow",
    capsule:
      "Houses and gardens lead here — deeply under-occupied stock, generous plots, and a bridge and town centre that make timed, short visits the practical way to work.",
    items: [
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "Detached and semi-detached family homes held for decades — 40.9% of Marlow households own outright — cleared room by room with the loft, garage and outbuildings included in the quote.",
      },
      {
        slug: "garden-clearance",
        emphasis: "primary",
        line: "Sheds, greenhouses, fence runs, decking and turf from the large plots at Marlow Bottom, Little Marlow and the riverside streets — a whole shed alone is £25.20 at the recycling centre.",
      },
      {
        slug: "wait-and-load",
        emphasis: "primary",
        line: "Marlow Central allows a six-hour maximum stay and the conservation streets are tight, so we book a slot, load what you point at and clear the space again.",
      },
      {
        slug: "property-clearance",
        emphasis: "secondary",
        line: "Refits in older houses produce bathroom suites, kitchen units, flooring and doors — the exact categories the council's bulky collection excludes and the recycling centre charges for one by one.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "secondary",
        line: "Two different jobs in one town: units on Fieldhouse Lane with a loading door and room to work, and High Street shops with neither.",
      },
      {
        slug: "flat-clearance",
        emphasis: "secondary",
        line: "Apartments above the High Street and West Street shops, converted houses on the older streets and a modest number of purpose-built blocks — narrow stairs and a short window outside.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "supporting",
        line: "Private renting runs 16.3% in the Marlow ward and 12.2% on its edges, so tenancy work is steady rather than constant — furniture, white goods and anything left behind.",
      },
      {
        slug: "office-clearance",
        emphasis: "supporting",
        line: "Office space here sits inside the business park rather than the town, so most office jobs are a suite within a unit — desks, chairs, pedestals and cabling.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Marlow",
    intro:
      "Photos first, a fixed price by the load, then a booked slot. Nothing is priced on the doorstep and nothing is measured in bags.",
    accessNote:
      "Marlow access note: tell us which side of the river you are on. Marlow Bridge carries a three-tonne weight limit and steel plates on its bollards narrow the gap to two metres, so a working clearance vehicle routes around it rather than over it. In the centre, Marlow Central car park allows a six-hour maximum stay, so town jobs are booked as timed visits.",
  },
  access: {
    heading: "Collection access in Marlow",
    capsule:
      "One bridge, one main street and a recycling centre most household vans are not allowed to drive into. Tell us the address and we plan the route and the window before the day.",
    points: [
      {
        icon: "alert-triangle",
        title: "Marlow Bridge is not a route for us",
        body: "The bridge carries a three-tonne weight limit — it was badly damaged in 2016 when a 37-tonne lorry attempted the crossing — and steel plates fitted to eight of its nine bollards narrowed the gap to 2,000mm across. A loaded clearance vehicle goes round, so jobs on the Bisham side are routed accordingly rather than being squeezed over the river.",
      },
      {
        icon: "clipboard-check",
        title: "The Clay Lane permit",
        body: "The recycling centre at Clay Lane, SL7 3DJ is open 9am to 6pm seven days a week with no booking and 11 unloading spaces — but a van, pickup, minibus, flatbed or any trailer bigger than 0.9m by 1.2m needs a vehicle permit. The permit lasts 31 days and can be renewed for up to 90, which is a lot of admin for one weekend of clearing.",
      },
      {
        icon: "pound-sterling",
        title: "What the tip charges once the free bags are gone",
        body: "The free DIY allowance is two 50-litre bags or one item measuring 2m by 0.75m by 0.7m. After that a whole shed is £25.20, a plasterboard sheet £11.80, an external door £16.60, a kitchen worktop £12.50, a boiler £29.40 and a 25-litre bag of rubble, soil, timber or a fence panel £4.20 — card payment only.",
      },
      {
        icon: "clock",
        title: "Six hours in the centre",
        body: "Marlow Central car park is open 24 hours with a six-hour maximum stay, while Station Approach allows 72. On-street permits only work in specified zones and a clearance vehicle cannot use one, so town-centre work is planned as a short, legal stop.",
      },
      {
        icon: "house",
        title: "Narrow streets and stairs above the shops",
        body: "The High Street, West Street, St Peter Street and Chapel Street are conservation-managed, with fabric from the 15th to the 19th century and flats above the shopfronts. Those clearances are carried down narrow staircases, so tell us the floor and the door and we bring the right size of vehicle.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, and you can check it on the public register before we load. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "Which Marlow properties generate the clearances?",
    capsule:
      "More than a third of Marlow homes are detached and nearly six in ten households have two or more spare rooms (Census 2021). The work is rarely one room — it is the whole house plus whatever is behind it.",
    paragraphs: [
      "The core of the town is old and protected: conservation-managed streets of 15th to 19th century buildings around the High Street, West Street, St Peter Street and Chapel Street, with Higginson Park on the river. Clearances there are constrained by the street rather than the property — a staircase, a narrow frontage and a parking window.",
      "Outwards, the stock opens up. Detached and semi-detached houses at Marlow Bottom, Little Marlow and Flackwell Heath sit on large plots with garages, sheds and greenhouses, and 43.2% of households in that ward own outright. A three-bedroom house with a full garage is typically two loads; a larger house with a loft, a garage and outbuildings is usually more.",
      "Eastern Marlow has a flooding history the council documents directly. Twenty-three properties flooded in 2014 and the Environment Agency identified 287 at risk of river flooding, while the Newt Ditch scheme names Dedmere Road, The Croft, Quarrydale Drive and Fieldhouse Lane as prone to flooding, with roughly 100 residential and 60 non-residential properties at risk. Water-damaged contents and stripped-out ground floors are ordinary clearance work here.",
    ],
    scenarios: [
      {
        title: "A riverside house being sold by an estate",
        body: "An executor needs a long-held family home emptied before it goes on the market — rooms, loft, garage, greenhouse and a shed. Papers, photographs and anything the family wants kept are set aside first, and the clearance is confirmed in writing when it is finished.",
      },
      {
        title: "A garden reset at Marlow Bottom",
        body: "A rotten shed, its concrete base, a run of fence panels and old decking all come out together. Priced by the load it is one visit and one number, instead of a shed charge, a bag charge and repeated trips to Clay Lane on a 31-day permit.",
      },
      {
        title: "A ground floor stripped out after water damage",
        body: "On one of the roads the council names as flood-prone, flooring, damaged units and ruined furniture are cleared so the repairs can start. We take the contents and the strip-out waste; anything contaminated or hazardous is not ours to handle and we say so up front.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Marlow",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that tells you which bridge we cannot cross, which permit your own van would need and what the tip charges per item — before you book, not after.`,
    points: areaProofPoints(
      `${business.baseArea} sits on the same stretch of the Thames as Marlow, reached along the A404, so Marlow, Marlow Bottom and Little Marlow are part of our regular working area.`,
    ),
    image: img.bulkBags,
  },
  serviceLinks: {
    intro:
      "All eight services run in Marlow at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Marlow rubbish clearance — frequently asked questions",
    intro: "Answers for the town centre, Marlow Bottom, Little Marlow and the Fieldhouse Lane side. Anything not covered, send photos and ask.",
    items: [
      {
        question: "Do you cover Marlow, Marlow Bottom and Little Marlow?",
        answer: `Yes — the town centre, Marlow Bottom, Little Marlow, Flackwell Heath and the Fieldhouse Lane side, all in Buckinghamshire. We reach them from ${business.baseArea} along the A404.`,
      },
      {
        question: "How much does rubbish removal cost in Marlow?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A garage clear-out is often a half load; a whole house with a loft and outbuildings is usually several.`,
      },
      {
        question: "Can your vehicle cross Marlow Bridge?",
        answer: "No — the bridge has a three-tonne weight limit and steel plates on its bollards narrow the gap to two metres, so a loaded clearance vehicle takes the longer route instead. It makes no difference to the price, which is set by the load rather than the journey.",
      },
      {
        question: "Do I need a permit to take my own van to the Clay Lane recycling centre?",
        answer: "Yes — vans, pickups, minibuses, flatbed trucks and any trailer bigger than 0.9m by 1.2m all need a vehicle permit, though a standard car does not. The permit runs for 31 days and can be renewed up to 90, and your free DIY allowance is still only two 50-litre bags a visit.",
      },
      {
        question: "Can you take a shed, fence panels and old decking?",
        answer: "Yes, dismantled and loaded by us, priced as part of the load. For comparison, the recycling centre charges £25.20 for a whole shed and £4.20 for each fence panel or 25-litre bag of rubble once your free allowance is used.",
      },
      {
        question: "Do you clear units on Fieldhouse Lane and at Globe Business Park?",
        answer: "Yes — units, workshops, storage and small offices, out through the loading doors and around the site's own access hours. Shops on the High Street are the opposite problem and are booked as short, timed visits instead.",
      },
      {
        question: "Can you clear a flat above a High Street shop?",
        answer: "Yes, and it is one of the trickier jobs in town: narrow stairs, no driveway and a six-hour maximum stay in Marlow Central. Send the floor, the staircase and where the door is, and we bring the right vehicle and enough hands to keep the visit short.",
      },
      {
        question: "Can you clear a property that has been flooded?",
        answer: "We clear the contents and the strip-out waste — furniture, flooring, damaged units and general household items. We do not handle contaminated or hazardous waste, and we will tell you straight away if something falls outside what a waste carrier can take.",
      },
      {
        question: "What happens to a boiler, a bath or a plasterboard ceiling?",
        answer: "They come out with everything else and are priced by the load, not per item. At the tip the same things are charged individually — £29.40 for a boiler, £11.80 for a plasterboard sheet and £16.60 for an external door — and the council's bulky collection will not take bathroom suites or building materials at all.",
      },
      {
        question: "How do you price a whole-house clearance here?",
        answer: "By how many loads come out, quoted from photographs of each room including the loft, the garage and any outbuildings. Marlow houses are large and nearly six in ten households have two or more spare rooms, so we would rather over-plan the vehicle than run out of space mid-job.",
      },
      {
        question: "Is there anything you will not take?",
        answer: "Asbestos, chemicals, gas bottles, clinical waste and anything else classed as hazardous. Everything else from a normal house, garden, flat or unit is fair game, and we will say before booking if something needs a specialist.",
      },
    ],
  },
  nearby: {
    intro: "We cover the towns along the Thames and the A404 either side of Marlow.",
  },
  cta: {
    heading: "Ready to clear your Marlow property?",
    subheading: "Send photos, get a price.",
    body: `A house before sale, a garden with a shed to come out, a flat above the shops or a unit on Fieldhouse Lane — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
