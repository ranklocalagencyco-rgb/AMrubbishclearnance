/**
 * /service-areas/maidenhead — content. Every local claim traces to research/maidenhead.md
 * (AECOM Housing Needs Assessment for the Maidenhead Neighbourhood Area, Feb 2024, using
 * Census 2021; RBWM waste, HWRC and parking pages; Borough Local Plan Policy ED2; developer
 * and local-press sources for the regeneration schemes).
 *
 * Do not add: a drive time or mileage from the base, flood-risk copy (the Jubilee River scheme
 * protects c. 3,000 properties), "affluent town" framing, Stafferton Way DIY charges or council
 * lead times (unpublished), a claim that we use any named disposal site, HMO or student angles.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const maidenhead: AreaPageData = {
  slug: "maidenhead",
  meta: {
    title: `Rubbish Removal Maidenhead | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Maidenhead — flats, house clearances, offices and units, from ${fromPriceText} a load. Town-centre blocks, permit streets and Boyn Hill to Cox Green, 7 days a week.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Maidenhead — town-centre apartments, Victorian houses in Boyn Hill and the Riverside, post-war semis in Furze Platt and Cox Green, and units on the business parks. Licensed carrier, fixed price by the load, loading and disposal included.`,
    image: img.clutteredRoom, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "What kind of clearances does Maidenhead need?",
    capsule:
      "Flats are the single largest housing type in Maidenhead's seven town wards at 29.5%, and private renting has grown by 53% in a decade to 22.8% of households (Census 2021). Tenancy changeovers and flat clearances sit alongside whole-house work.",
    paragraphs: [
      "Maidenhead is the busiest mix on our patch. Around the station and St Mary's ward, purpose-built blocks account for over a quarter of the housing stock, and a 429-home build-to-rent scheme at The Landing sits beside the Elizabeth line platforms. That end of town produces flat clearances, end-of-tenancy work and managed-building logistics — lifts, loading bays and podium car parks rather than driveways.",
      "Ring the centre and the picture changes: Victorian and Edwardian villas in Boyn Hill and along the Riverside, inter-war and post-war semis in Furze Platt, Belmont, Oldfield and Cox Green. Detached and semi-detached homes are still 53.7% of the stock, and their numbers have been falling as large plots are redeveloped or converted into flats — so a house clearance here is often the last step before a sale to a developer.",
      `Then there is the working town: the Local Plan protects fourteen employment sites, from Vanwall Business Park and Maidenhead Office Park to the Cordwallis and Furze Platt industrial areas, and the town centre is being rebuilt around the Nicholson Quarter. All of it is priced the same way — by the load, from ${fromPriceText}, quoted from photos.`,
    ],
    image: img.clearedRoom, // <!-- REAL IMAGE PREFERRED -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Maidenhead?",
    capsule: `${costSentence} A fourth-floor flat and a four-bedroom house are priced from the same table — the difference is how many loads, not a surcharge for stairs.`,
    note: "The Royal Borough's large-item collection takes up to five items from the front of the property on a Wednesday or Thursday, from £50 for one item to £80 for five. It cannot take anything from an upstairs flat without kerbside frontage, and refuses building waste, garden waste, sheds, soil, rubble and pianos.",
  },
  services: {
    heading: "Clearance services in Maidenhead",
    capsule:
      "The order here is different from the villages around it: flats and tenancy work lead alongside house clearance, with offices and units close behind and garden work the supporting act.",
    items: [
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "Purpose-built blocks around the station and St Mary's, including new managed buildings where everything moves through a lift and a booked loading bay.",
      },
      {
        slug: "house-clearance",
        emphasis: "primary",
        line: "Period houses in Boyn Hill and the Riverside and family semis in Furze Platt, Belmont and Cox Green — probate and downsizing clearances, covered in detail on the Maidenhead house clearance page.",
      },
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "primary",
        line: "Landlord and agent changeovers: private renting is 22.8% of households here and rose by more than half between 2011 and 2021.",
      },
      {
        slug: "office-clearance",
        emphasis: "secondary",
        line: "Desks, racking and IT from Vanwall Business Park, Whitebrook Park, Tectonic Place and Maidenhead Office Park, including floors emptied ahead of conversion.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "secondary",
        line: "Units on the Cordwallis, Boyn Valley, Prior's Way and Furze Platt estates, and shopfronts moving as the Nicholson Quarter redevelopment proceeds.",
      },
      {
        slug: "wait-and-load",
        emphasis: "secondary",
        line: "The practical answer on permit-bay streets such as Grenfell Road and Norfolk Road, and in a centre that lost its 734-space multi-storey.",
      },
      {
        slug: "property-clearance",
        emphasis: "secondary",
        line: "Whole properties emptied before a sale, a conversion or a redevelopment — the reason detached houses on large plots keep disappearing from the Census figures.",
      },
      {
        slug: "garden-clearance",
        emphasis: "supporting",
        line: "Sheds, fencing and garden furniture from the larger plots in Pinkneys Green, Cox Green and along the Riverside — none of which the council's large-item service accepts.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Maidenhead",
    intro: "Photos, a fixed price, then a booked slot. Flats and offices are quoted the same way as houses.",
    accessNote:
      "Maidenhead access note: for a flat, tell us the floor, the lift, any height limit on a podium or basement car park and whether a loading bay has to be booked. For a house near the centre, tell us if the street is resident-permit only. For a unit, tell us the opening hours we have to work around.",
  },
  access: {
    heading: "What to tell us about your Maidenhead property",
    capsule:
      "Parking near the centre is tightly controlled and the town-centre car parking has changed. Two or three details when you send the photos let us plan the vehicle, the crew and the timing.",
    points: [
      {
        icon: "building-2",
        title: "Managed blocks and loading bays",
        body: "New apartment buildings around the station run on lifts, concierge desks and bookable loading bays, and some car parks have height limits a clearance vehicle cannot pass. Tell us the floor and the building's rules and we work to them.",
      },
      {
        icon: "map-pin",
        title: "Resident permit streets",
        body: "Streets such as Grenfell Road (Zone M) and Norfolk Road allow parking only in resident permit bays, and the Royal Borough's permits are virtual, issued to residents rather than visiting vehicles. On those roads we plan a wait-and-load so the vehicle is there only while it is being filled.",
      },
      {
        icon: "truck",
        title: "A changing town centre",
        body: "The 734-space Broadway multi-storey closed at the end of 2022 and was demolished in 2024, and the Nicholsons Centre is making way for the Nicholson Quarter. If a road closure or loading restriction affects your unit, tell us when you book and we will plan the approach.",
      },
      {
        icon: "clipboard-check",
        title: "Why your van gets turned away",
        body: "Stafferton Way is for Royal Borough residents only, needs a permit for every van visit, has a 2.1 m height barrier, refuses vans over 5.5 m along with Luton, long-wheelbase and tipper types, and limits DIY waste to one car-boot load a month. A hired van often cannot get in at all.",
      },
      {
        icon: "house",
        title: "Period houses and conservation streets",
        body: "Boyn Hill, the Riverside, Pinkneys Green and the Furze Platt Triangle are conservation areas of villas and larger plots. We clear floor by floor, keep original fittings where they are, and agree in advance where the vehicle can stand on a narrow frontage.",
      },
      {
        icon: "shield-check",
        title: "The council's own advice",
        body: `The Royal Borough tells residents they must use a licensed waste carrier for anything it does not collect, and a householder whose waste is fly-tipped can face a £600 fixed penalty. Our registration is ${reg} and you can check it before we arrive.`,
      },
    ],
  },
  property: {
    heading: "What are Maidenhead's homes like to clear?",
    capsule:
      "Flats are 29.5% of the stock and detached and semi-detached homes 53.7% (Census 2021), so a Maidenhead week covers both extremes. Around 4,289 residents are aged 75 or over, and most future older households here are expected to be owner-occupiers.",
    paragraphs: [
      "The flats split into two eras. The 1960s to 2000s blocks near the centre have narrow stairwells, small lifts and shared bin stores, and turn over regularly between tenancies. The new buildings around the station — The Landing's 429 rental homes, the roughly 250 apartments at Chapel Arches — are managed developments where the clearance is planned with the building rather than around it.",
      "The houses are Victorian and Edwardian villas in Boyn Hill and along the Riverside, several floors with cellars and outbuildings, and inter-war and post-war semis with garages, lofts and long gardens across Furze Platt, Belmont, Oldfield and Cox Green. A large share of our house work follows decades of ownership in the same home: a move into smaller accommodation, or an executor preparing a sale.",
      "Specialist older-person housing in the town runs below the national rate for its 75-plus population, so downsizing moves often go to a flat elsewhere or out of the area, and the family home comes to us complete — furniture, loft, garage and shed.",
    ],
    scenarios: [
      {
        title: "A one-bed flat between tenancies",
        body: "A letting agent has three days between tenants in a block near the station. Photos are sent from the check-out inspection, the price is agreed for a quarter load, and the flat is cleared through the lift and the loading bay in a single morning, with the keys returned to the office.",
      },
      {
        title: "A Boyn Hill villa before sale",
        body: "A family is selling a three-storey Victorian house that has been in the same hands for decades. The clearance runs floor by floor over a day — cellar, rooms, loft and outbuilding — with anything the family wants to keep set aside first and nothing original removed from the building.",
      },
      {
        title: "An office floor at a business park",
        body: "A tenant is handing back a floor at the end of a lease and needs desks, chairs, pedestals and racking gone before the dilapidations inspection. The work is quoted from photos, priced by the load and booked around the building's access hours.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Maidenhead",
    accent: whyAccent,
    capsule: `An upper-tier registered waste carrier (${reg}) working the Royal Borough daily — the same authority, the same rules and the same recycling-centre restrictions our Maidenhead customers deal with.`,
    points: areaProofPoints(
      `Maidenhead sits along the A308 and M4 corridor from our ${business.baseArea} base, so it is a regular part of our round for both domestic and commercial work.`,
    ),
    image: img.parkingAccess,
  },
  serviceLinks: {
    intro: "All eight services run in Maidenhead at the published load prices. House clearance has a dedicated Maidenhead page; the rest link through to the main service pages.",
  },
  faq: {
    heading: "Maidenhead rubbish clearance — frequently asked questions",
    intro: "The questions we are asked most about clearances in the town centre, the suburbs and the business parks.",
    items: [
      {
        question: "Which parts of Maidenhead do you cover?",
        answer: `All of it — the town centre and St Mary's, Boyn Hill, Furze Platt, Pinkneys Green, Belmont, Oldfield, the Riverside and Cox Green, plus the business parks and Bray on the edge. We work along the A308 and M4 corridor from our base in ${business.baseArea}.`,
      },
      {
        question: "How much does rubbish removal cost in Maidenhead?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) up to ${fullPriceText} for a full load (up to ${fullWeightText}), including the labour and licensed disposal. Send photos of each room, or the flat and its store cupboard, and we will tell you which load size fits before you commit.`,
      },
      {
        question: "Can you clear a flat in one of the blocks by the station with no street frontage?",
        answer: "Yes — that is routine work here, and it is exactly what the council's kerbside service cannot do. Tell us your floor, whether there is a lift, the height limit on any podium or basement car park, and whether the building requires a loading bay to be booked.",
      },
      {
        question: "My street is resident-permit only — where will the vehicle go?",
        answer: "On roads like Grenfell Road and Norfolk Road, parking is limited to resident permit bays and a clearance vehicle cannot use one. We plan those jobs as a wait-and-load, carrying everything out in one continuous run so the vehicle stands for the shortest possible time.",
      },
      {
        question: "Should I use the council's large item collection instead?",
        answer: "For one to five liftable items you can leave at the front of the property on a Wednesday or Thursday, it is the cheaper route at £50 to £80. It will not take building waste, garden waste, sheds, soil, rubble, pianos or American-style fridges, and it cannot serve an upstairs flat with no frontage — that is where a load price makes more sense.",
      },
      {
        question: "Why was my hired van turned away from Stafferton Way?",
        answer: "The site is for Royal Borough residents only, requires a permit for every van visit, and has a 2.1 m height barrier that excludes vans over 5.5 m along with Luton, long-wheelbase and tipper vehicles. DIY waste is also capped at one car-boot load a month, which a kitchen or a fence run passes immediately.",
      },
      {
        question: "Do you clear offices and units on the business parks?",
        answer: "Yes — Vanwall Business Park, Whitebrook Park, Tectonic Place, Maidenhead Office Park and the Cordwallis, Boyn Valley, Prior's Way and Furze Platt estates are all in our regular commercial round. Furniture, racking, stock and packaging are priced by the load like any other clearance.",
      },
      {
        question: "Can you clear a period house without disturbing original features?",
        answer: "Yes. In the Boyn Hill and Riverside conservation areas we remove contents and loose fittings only, work floor by floor, and protect the route out — fireplaces, panelling and anything fixed stay exactly where they are.",
      },
      {
        question: "How do I check you are a licensed waste carrier?",
        answer: `The Royal Borough's own guidance is that residents must use a licensed carrier for anything it does not collect. Search ${reg} on the Environment Agency's public register and you will find ${business.name} listed as an upper-tier carrier.`,
      },
      {
        question: "What happens to everything you take away?",
        answer: "It goes to licensed waste and recycling facilities, with furniture and recyclable materials separated where they can be reused. Registration means we are accountable for each load, which is what protects you from the householder duty-of-care penalty.",
      },
      {
        question: "How soon can you collect in Maidenhead?",
        answer: `${business.sameDayLine} ${business.openingHoursDisplay}, so an early start before a check-out inspection or a lease handover is usually possible.`,
      },
    ],
  },
  nearby: {
    intro: "Marlow is upstream on the Thames, Langley sits on the Slough side and Ascot to the south — each has its own page with local council and access detail.",
  },
  cta: {
    heading: "Ready to clear your Maidenhead property?",
    subheading: "Send photos, get a price.",
    body: `A flat between tenancies, a family house before sale, or a floor of office furniture — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
