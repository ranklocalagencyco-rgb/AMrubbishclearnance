/**
 * /service-areas/egham — content. Every local claim traces to research/egham.md
 * (Census 2021 via Nomis for the four Runnymede wards covering Egham, Egham Hythe and Englefield
 * Green; Runnymede Borough Council's HMO licensing pages, car park directory and Magna Square news
 * pages; Royal Holloway's own facts and figures; Runnymede Borough Council's inward-investment site
 * for Thorpe Industrial Estate and Egham office space).
 *
 * Egham shares Runnymede with Chertsey and Surrey County Council with Staines and Virginia Water.
 * The Chertsey page already carries the household-collection exclusion, the £95 and £125 charity
 * bulky bands, Lyne CRC's Thursday and Friday closure and the Thames flood channel; the Staines
 * page already carries the Surrey van-permit framing. This page must NOT restate any of them
 * beyond a single passing clause. Its own material is tenure — the highest private-rented share of
 * any ward across the twelve area pages — plus HMO licensing, Magna Square, the town car-park
 * height barriers and Thorpe Industrial Estate.
 *
 * Do not add: a drive time, response time or distance from the base (not verified), a ward-level
 * 65+ share (TS007A is not published for 2022 wards), named occupiers at Thorpe Industrial Estate,
 * Egham Business Park or the serviced office park, named retailers at Magna Square, any claim of a
 * relationship with Royal Holloway, Runnymede Borough Council or Surrey County Council, any
 * characterisation of students or of HMO density as a local problem, any advice on HMO licensing,
 * planning or landlord obligations, or Magna Carta and Runnymede meadows tourism framing.
 */
import { business } from "../business";
import { fromPriceText, fromWeightText, fullPriceText, fullWeightText } from "../pricing";
import { reg, costSentence, whyAccent } from "../servicePages/shared";
import { img } from "../servicePages/images";
import { areaProofPoints } from "./shared";
import type { AreaPageData } from "./types";

export const egham: AreaPageData = {
  slug: "egham",
  meta: {
    title: `Rubbish Removal Egham | Clearance from ${fromPriceText}`,
    description: `Licensed rubbish removal in Egham from ${fromPriceText} a load — end of tenancy, flat, landlord and commercial clearance across Egham, Egham Hythe and Englefield Green. Booked to your check-out date. Open 7 days.`,
  },
  hero: {
    lead: `Rubbish removal and clearance across Egham — properties emptied to a fixed check-out date, flats near the station, landlord strip-outs between lettings, and units at Thorpe. Priced by the load from photographs, with loading and licensed disposal included.`,
    image: img.afterGarage, // <!-- REAL IMAGE PREFERRED -->
  },
  context: {
    heading: "Why does clearance in Egham run to a date?",
    capsule:
      "35.8% of households in the Egham Town ward rent privately — the highest share anywhere we cover — with 32.4% at Englefield Green East and 28.2% at Englefield Green West. In a town that rents, a clearance is not a chore for the weekend; it is a deadline.",
    paragraphs: [
      "Most of the work here belongs to somebody handing keys back or taking them on. Check-outs land on a named day, inventories are checked the same week, and a property that is still half full on the morning costs somebody money. Royal Holloway has 12,662 students on a 135-acre campus in the town, which fixes a good part of that calendar in place before anyone books anything.",
      "The other half is landlord work. Runnymede requires a licence for a house in multiple occupation once five or more people live there, licences run for five years, and the borough charges £815 for a basic application and £723 to renew. Properties get brought up to standard on that cycle — kitchens out, bathrooms out, flooring up, mattresses and furniture gone — and none of that is a job for a household bin round.",
      `So we price by the load and book to your date, from ${fromPriceText} a quarter load, quoted from photographs before anything is confirmed. We load it, we carry it, and the disposal is documented in writing for the letting file.`,
    ],
    image: img.officeWorkersAi, // <!-- AI ACCEPTABLE -->
  },
  pricing: {
    heading: "How much does rubbish removal cost in Egham?",
    capsule: `${costSentence} A flat between tenants is usually a quarter or half load; a five-bed shared house at the end of the academic year is often more.`,
    note: "Worth knowing before you compare: a clearance vehicle does not fit into a barriered car park in Egham. Waspe Farm on Station Road is capped at 2.10 metres, Hummer Road at 2.25 and Pooley Green at 2.20, and the one town car park without a height barrier holds you to two hours. Town-centre jobs are priced and planned as a booked kerbside stop, not as a car-park visit.",
  },
  services: {
    heading: "Clearance services in Egham",
    capsule:
      "The most heavily rented town on our list, a university campus that sets the calendar, a rebuilt town centre and an industrial estate laid out as business villages — so the work here is tenancies, flats and landlord strip-outs first.",
    items: [
      {
        slug: "end-of-tenancy-clearance",
        emphasis: "primary",
        line: "35.8% of Egham Town households rent privately, 34.1% of them from a landlord or letting agency — properties emptied to the check-out date, with furniture, white goods and everything left behind taken in one visit.",
      },
      {
        slug: "flat-clearance",
        emphasis: "primary",
        line: "27.7% of Egham Town and 22.9% of Englefield Green West live in purpose-built flats, and Magna Square added 67 apartments and 34 affordable homes to the town centre — stairs, lifts, shared entrances and a timed stop outside.",
      },
      {
        slug: "property-clearance",
        emphasis: "primary",
        line: "Runnymede licenses houses in multiple occupation at five or more occupants on a five-year cycle, so strip-outs recur here — kitchen units, bathroom suites, flooring, mattresses and old furniture cleared before a property is relet.",
      },
      {
        slug: "house-clearance",
        emphasis: "secondary",
        line: "Englefield Green East is 47.4% detached with 57.3% of households holding two or more spare rooms — whole houses cleared room by room, loft and garage included in the same quote.",
      },
      {
        slug: "commercial-clearance",
        emphasis: "secondary",
        line: "Thorpe Industrial Estate is the largest in Runnymede, spread across business villages and parks with a seven-unit multi-let warehouse scheme inside it — stock, racking, pallets and fit-out waste on the site's own access hours.",
      },
      {
        slug: "office-clearance",
        emphasis: "secondary",
        line: "40,000 sq ft of serviced office space on an Egham office park means suites handed back at short notice — desks, chairs, pedestals, cabling and the contents of a storeroom.",
      },
      {
        slug: "garden-clearance",
        emphasis: "supporting",
        line: "Real gardens are mostly up the hill at Englefield Green East, where 47.4% of homes are detached — green waste, sheds and fence runs, rather than the flats and terraces that make up much of the town.",
      },
      {
        slug: "wait-and-load",
        emphasis: "supporting",
        line: "Useful for part loads and quick town-centre jobs where the vehicle cannot sit for long — we arrive, load what you point at and go.",
      },
    ],
  },
  process: {
    heading: "How rubbish clearance works in Egham",
    intro:
      "Photos first, a fixed price by the load, then a slot booked to your date. Nothing is priced on the doorstep and nothing is measured in bin bags.",
    accessNote:
      "Egham access note: tell us the address and where a vehicle can legally stand. Every barriered council car park in the town is between 2.10 and 2.25 metres, so a clearance vehicle works from the kerb — which means a booked, timed stop rather than an open-ended afternoon, especially around the station and the High Street.",
  },
  access: {
    heading: "Collection access in Egham",
    capsule:
      "Height barriers on every town car park, short maximum stays, and check-outs that will not move. We plan the stop and the timing before the day rather than on it.",
    points: [
      {
        icon: "truck",
        title: "2.10 metres at Waspe Farm",
        body: "The council's own car park directory caps Waspe Farm on Station Road at 2.10 metres, Hummer Road at 2.25 and Pooley Green Recreation Ground at 2.20. No working clearance vehicle goes under any of them, so town-centre and station-area jobs are loaded from the kerb at a time we agree with you.",
      },
      {
        icon: "clock",
        title: "Two hours, then no return for eight",
        body: "Egham Library car park has no height barrier but a two-hour maximum stay with no return within eight hours, and Pooley Green allows five hours with no return within two. Those limits are the reason we book a slot and work to it instead of parking up for the day.",
      },
      {
        icon: "key",
        title: "Booked to the check-out, not to our week",
        body: "Tenancy clearances are dated work — the inventory check happens whether the flat is empty or not. Give us the date when you enquire and the slot is held for it, including weekends.",
      },
      {
        icon: "building-2",
        title: "Business villages, each with its own gate",
        body: "Thorpe Industrial Estate is arranged as separate business villages and parks rather than one yard, and the multi-let warehouse units inside it run their own delivery and access hours. We book the slot with the site as well as with you.",
      },
      {
        icon: "file-text",
        title: "Paperwork for the letting file",
        body: "Where waste went matters to an agent or a landlord as much as the fact it has gone. Every clearance is confirmed in writing, so there is something to put on file when the deposit is settled.",
      },
      {
        icon: "shield-check",
        title: "Licensed disposal, checkable",
        body: `Everything leaves under our upper-tier waste carrier registration, ${reg}, which you can look up on the public register before we load. We do not take asbestos or hazardous waste of any kind.`,
      },
    ],
  },
  property: {
    heading: "What are Egham's homes like to clear?",
    capsule:
      "Four wards that could not be less alike: Egham Town is 27.7% flats and 35.8% privately rented, Englefield Green East 47.4% detached, Englefield Green West 42.0% owned, and Egham Hythe 47.8% semi-detached (Census 2021).",
    paragraphs: [
      "Egham Town is the rental core. Just over half of it is owner-occupied, more than a third rents privately, and more than a quarter of households live in purpose-built flats. Magna Square — the council's £90m town-centre scheme launched in summer 2022 at the junction of Station Road North and the High Street — added 34 affordable homes, 67 apartments and 100 student rooms to that, and all of the apartments are now sold or let with 101 households in occupation. Flats and turnover, in other words, in the middle of town.",
      "Englefield Green splits in two, and the two halves need different jobs. East is 47.4% detached and 65.2% owner-occupied with 32.5% owning outright and 57.3% of households holding two or more spare rooms — that is whole-house and estate clearance, lofts and garages included. Yet a third of the same ward rents privately and 4.6% of its homes are converted or shared houses, so large properties let room by room sit on the same streets as long-held family homes. West is different again: the lowest owner-occupation of the four at 42.0%, with 27.8% renting socially, 16.5% of it council, and a quarter of the ward in terraced houses.",
      "Egham Hythe is the settled one — 47.8% semi-detached, 58.0% owned and 23.8% social renting, of which 18.0% is council. Void clearances before a reletting are ordinary work there, and so are downsizes and probate houses. Between the four wards, a quote here depends far more on which part of Egham you are in than on how many rooms you have.",
    ],
    scenarios: [
      {
        title: "A shared house at Englefield Green emptied between tenancies",
        body: "Five bedrooms of furniture, mattresses, kitchen contents and whatever was left in the garden, all to be gone before the check-out. We work to the date, take it in one visit where the access allows, and confirm the disposal in writing.",
      },
      {
        title: "A town-centre flat cleared before a check-in",
        body: "A one or two-bedroom flat with stairs or a lift and nowhere for a vehicle to sit for long. We agree the standing position and the time in advance, carry from the door and leave the communal areas as we found them.",
      },
      {
        title: "A house stripped back before it is relet",
        body: "Old units, a bathroom suite, carpets and tired furniture out so the refit can start. It is priced by the load like everything else, and anything hazardous is flagged straight away rather than loaded.",
      },
    ],
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Egham",
    accent: whyAccent,
    capsule: `A registered upper-tier waste carrier (${reg}) that books to your check-out date, prices from photographs and puts the disposal in writing — which is what an agent or a landlord actually needs on file.`,
    points: areaProofPoints(
      `Egham, Englefield Green and Egham Hythe sit on our regular round from ${business.baseArea}, so a tenancy date is booked in advance rather than fitted in around everything else.`,
    ),
    image: img.loadingBay,
  },
  serviceLinks: {
    intro:
      "All eight services run in Egham at the same published prices — domestic and commercial, single items to whole properties.",
  },
  faq: {
    heading: "Egham rubbish clearance — frequently asked questions",
    intro: "Answers for Egham, Egham Hythe, Englefield Green and Thorpe. Anything not covered here, send photos and ask.",
    items: [
      {
        question: "How much does rubbish removal cost in Egham?",
        answer: `From ${fromPriceText} for a quarter load (up to ${fromWeightText}) to ${fullPriceText} for a full load (up to ${fullWeightText}), with labour and licensed disposal included. A one-bedroom flat between tenants is often a quarter or half load; a shared house at the end of a tenancy is usually more.`,
      },
      {
        question: "Can you work to a fixed check-out date?",
        answer: "Yes — that is most of what we do here. Give us the date when you enquire and the slot is held for it, weekends included.",
      },
      {
        question: "Can you clear a shared student house at the end of the year?",
        answer: "Yes, including the bedrooms, the kitchen, the mattresses and anything left in the garden or the shed. Send photos of each room and we quote the number of loads rather than counting items.",
      },
      {
        question: "Where will the vehicle park in the town centre?",
        answer: "At the kerb, at a time we agree with you — every barriered council car park in Egham is between 2.10 and 2.25 metres and a clearance vehicle does not fit under any of them. Tell us the address when you enquire and we plan the stop before the day.",
      },
      {
        question: "Do you clear flats at Magna Square and around the station?",
        answer: "Yes. Tell us the floor, whether there is a lift, and where a vehicle can stand, and we price the carry as part of the load.",
      },
      {
        question: "I am a landlord bringing a house up to HMO standard — can you strip it out?",
        answer: "Yes: kitchen units, bathroom suites, flooring, mattresses and old furniture, cleared by the load. We handle the clearance only and do not advise on licensing, standards or planning.",
      },
      {
        question: "Can you take mattresses, sofas and white goods from a rental?",
        answer: "Yes, all three, and they go into the load price rather than being charged as separate items. Fridges and freezers are handled separately from general waste, so tell us if there are any.",
      },
      {
        question: "Do I get proof of disposal for the letting file?",
        answer: `Yes — every clearance is confirmed in writing, and our upper-tier registration ${reg} is on the Environment Agency's public register. Duty of care sits with whoever produced the waste, so keeping that record matters.`,
      },
      {
        question: "Do you clear units at Thorpe Industrial Estate?",
        answer: "Yes — warehouse units, storage, workshops and serviced office suites. Those sites run their own access and delivery hours, so we book the slot with the site as well as with you.",
      },
      {
        question: "Can you clear a whole house at Englefield Green?",
        answer: "Yes, and it is common work there: 57.3% of households in that ward have two or more spare rooms. Send photos of every room plus the loft hatch and the garage and we quote the loads up front.",
      },
      {
        question: "Do you cover Egham Hythe and Pooley Green as well?",
        answer: "Yes — Egham, Egham Hythe, Pooley Green, Englefield Green and Thorpe are all the same coverage and the same prices. Nothing is priced by postcode.",
      },
      {
        question: "Would the council collect this instead?",
        answer: "For two or three things you can put outside, it is worth the phone call: Runnymede books bulky collections in advance, prices them by the number of items and only ever collects from outside the property. That rules it out for a flat with no frontage, a check-out date that will not move, or a shared house where the rubbish is still in five bedrooms. Those are the jobs a load price is for — we come in, carry it out and take it away in the same visit.",
      },
      {
        question: "How do I check your waste carrier registration?",
        answer: `Look up ${reg} on the Environment Agency's public register, and ${business.name} on Companies House under number ${business.companyNumber}. Check both before you book anyone, not just us.`,
      },
      {
        question: "Where does an Egham load actually end up?",
        answer: "At licensed transfer and recycling facilities, booked in against our carrier registration, where wood, metal, cardboard and clean garden waste are pulled out for recycling and usable furniture is passed on rather than broken up. Fridges, freezers and mattresses travel separately because they cannot go through the same stream. None of it goes to a household recycling centre: those are Surrey County Council's and are for residents bringing their own waste, not for a carrier bringing yours.",
      },
    ],
  },
  nearby: {
    intro: "We cover the Surrey towns either side of Egham as well as the Berkshire side of the river.",
  },
  cta: {
    heading: "Ready to clear your Egham property?",
    subheading: "Send photos, get a price.",
    body: `A flat before a check-in, a shared house at the end of a tenancy, a strip-out before reletting or a unit handed back at Thorpe — photos are enough for a firm price in most cases. ${business.openingHoursShort}.`,
  },
};
