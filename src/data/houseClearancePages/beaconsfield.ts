/**
 * House Clearance Beaconsfield — /service-areas/beaconsfield/house-clearance
 *
 * Local claims trace to research/beaconsfield.md: 2021 census for Beaconsfield ward — 47.1%
 * detached, 69.8% owner-occupied, 38.3% owned outright; the Old Town is built around four
 * Ends with around 129 listed buildings, frontages on the pavement and long plots reached
 * through coaching entrances; kerbside spaces in the Ends carry no time limit and therefore
 * little turnover; Holtspur is post-war; the neighbourhood plan identifies Areas of Special
 * Character where large plots are redeveloped; listing controls the fabric of a building, not
 * its contents, and fixtures forming part of that fabric must not be removed without consent.
 *
 * Deliberate gaps (research/beaconsfield.md section 17): no drive time or mileage, no wealth
 * framing, no Bekonscot/Disraeli/film-school colour, no claim that the neighbourhood plan is
 * adopted, no naming of permit zones or car parks, no naming of the disposal sites we use, no
 * bulky-collection lead times, no suggestion that we remove fixed heritage features or handle
 * asbestos, no naming of retirement schemes or blocks as if they were built.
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

export const beaconsfieldHouseClearance: HouseClearancePageData = {
  slug: "beaconsfield",
  meta: {
    title: "House Clearance Beaconsfield",
    description: `House clearance in Beaconsfield from ${fromPriceText} a load. Licensed waste carrier for Old Town period houses, cellars and attics, probate and executor work.`,
  },
  hero: {
    lead: "Beaconsfield house clearances are usually about what is being settled rather than what is being thrown away: an estate, a sale, or a family home that has been lived in for decades. We clear Old Town period houses, New Town family homes and Holtspur properties as a licensed waste carrier, working to whatever timetable the family or the solicitor has set.",
    image: img.kitchenClearanceBefore,
  },
  need: {
    heading: "When do you need a house clearance in Beaconsfield?",
    capsule:
      "Beaconsfield clearances cluster around property changing hands — probate, a sale, or a family home being emptied before it is refurbished. In the 2021 census for Beaconsfield ward 38.3% of households owned outright, so most of these houses have been lived in a long time.",
    paragraphs: [
      "Long ownership is the thread running through the work here. With 69.8% of households owner-occupiers and 38.3% owning with no mortgage at all, a house that comes up for clearance has usually held the same family for years — which means loft and cellar storage, furniture bought for rooms that have since changed use, and paperwork nobody has had a reason to go through. Volume builds quietly in a house like that, and it is why we quote from photographs of every room rather than by bedroom count.",
      "Probate is the single most common reason people look for a house clearance here, and in Beaconsfield it often arrives through an intermediary — an executor living elsewhere, a family member coordinating from another county, or a solicitor's office arranging access on the estate's behalf. That section of this page is written for exactly that situation, including how we take instructions when nobody can be at the property.",
      "The Old Town changes how the same job is done. Roughly 129 listed buildings sit around the four Ends, many with frontages directly on the pavement and long plots running back to yards reached through old coaching entrances. Clearing a house there is less about the size of the load and more about the route it takes out, which is why the access section below is the part worth reading before you book anything.",
      "The rest of the work is renovation and resale. Houses in the newer roads and in Holtspur are emptied before a refurbishment starts, and the neighbourhood plan identifies Areas of Special Character where large plots are redeveloped — properties that get stripped of contents before the builders arrive. We clear the contents and the loose fittings so a builder can start on an empty house.",
    ],
    image: img.mattressBoxes,
  },
  pricing: {
    heading: "How much does house clearance cost in Beaconsfield?",
    capsule:
      "Clearance is quoted on what actually leaves the house, so a period property is priced no differently from a modern one. Photographs or a free walkthrough are enough for a fixed figure covering labour, loading, transport and licensed disposal.",
    typical:
      "An Old Town house with a cellar and three floors is normally several loads. We would rather see it first and give you one price for the lot than quote low and add to it.",
    note: estateExpenseNote,
  },
  included: {
    heading: "What is included in a Beaconsfield house clearance",
    intro:
      "The quote covers the carry, the load and the licensed disposal. These are the parts of a Beaconsfield property we are most often asked to take on.",
    rows: [
      {
        item: "Whole-house contents",
        details:
          "Front to back through the house — reception rooms, kitchen, bedrooms and the rooms above them, including anything left in fitted cupboards.",
      },
      {
        item: "Period furniture and antiques",
        details:
          "Careful handling of older, heavier furniture, with the option to set items aside for a valuer or an auction house instead of loading them.",
      },
      {
        item: "Cellars and attic rooms",
        details:
          "Contents brought up from cellars and down from attic rooms and roof spaces, including anything stored on boards under the eaves.",
      },
      {
        item: "Carrying down period staircases",
        details:
          "Wardrobes, bed frames and bulky furniture dismantled where narrow or turning staircases will not take them whole.",
      },
      {
        item: "White goods and kitchen contents",
        details:
          "Fridges, freezers, washing machines, ovens and the full contents of cupboards, removed once appliances have been disconnected.",
      },
      {
        item: "Carpets, curtains and floor coverings",
        details:
          "Carpets, underlay, rugs, curtains and blinds lifted and taken away when a house is being emptied for sale or refurbishment.",
      },
      {
        item: "Rear yards, stores and garden buildings",
        details:
          "Sheds, old coach-house stores and yard contents cleared with the house, carried out through the frontage or the entrance the plot uses.",
      },
      {
        item: "Loose fittings only — the fabric stays",
        details:
          "We remove contents and free-standing fittings. Anything forming part of the building itself, such as panelling, fireplaces or fitted joinery, is left in place.",
      },
      {
        item: "Bagging and sorting on the day",
        details:
          "Loose contents are bagged by our team, so nothing has to be boxed up or sorted before we arrive.",
      },
      {
        item: "Left clear and swept",
        details:
          "The house is left empty and brushed through, ready for an agent, a builder or a handover of keys.",
      },
    ],
    notAccepted: notAcceptedStandard,
  },
  probate: {
    heading: "Probate and bereavement house clearance in Beaconsfield",
    capsule:
      "Emptying a house after a death is a different job from an ordinary clearance, and it usually falls to someone already managing a great deal else. We work at the pace the family sets and nothing leaves until you have said it can.",
    paragraphs: [
      "A large share of the probate clearances we are asked about in Beaconsfield are coordinated at one remove — an executor in another county, a solicitor's office holding the keys, or one family member acting for several. We are used to working that way: a written quote from photographs, a single point of contact, and the date arranged with whoever holds access rather than with whoever inherited the house.",
      "Timing is a question for the estate, not for us. Some families want the house emptied as soon as the funeral is behind them; others are waiting on the grant of probate before anything moves. Ask your solicitor what can be removed and when, and we will fit around their answer without pressing for a date.",
      "Personal papers, photographs, documents and anything that looks valuable are set aside rather than loaded, and handed back to the executor or the family. In older houses this matters more than people expect, because the things worth keeping are rarely in one place — tell us what you are looking for and we will keep an eye out as the rooms come clear.",
      "If the family has not decided what it wants to do yet, there is no need to book anything. Send photographs whenever it suits, keep the price on file, and come back to it when the estate is ready.",
    ],
    points: [
      "One written quote, addressed to whoever is handling the estate.",
      "We take instructions from the executor or the family, not from whoever opens the door.",
      "Documents, photographs and personal effects are set aside and returned.",
      "Access can be arranged through a key-holder if nobody can attend.",
      "Licensed waste carrier registration you or the solicitor can check on the public register.",
    ],
    cta: { label: "Talk to us when you are ready", href: "/contact" },
  },
  process: {
    heading: "How a house clearance in Beaconsfield works",
    intro:
      "Three steps, the same as every job — with the route out of the property agreed before anyone starts carrying, because in the Old Town that is what sets the day.",
    accessNote: `Tell us which part of Beaconsfield the house is in and what the frontage looks like: a driveway in the New Town or Holtspur means we can load at the door, while a house on one of the Ends usually means carrying to where the vehicle can legally stand. Photographs of the cellar, the attic rooms and the staircase are as useful to us as the main rooms. ${walkthroughNote}`,
  },
  access: {
    heading: "What makes an Old Town clearance different?",
    capsule:
      "In Beaconsfield the load is rarely the problem — the route is. Frontages on the pavement, long plots behind coaching entrances and houses on three floors all change how a whole-house clearance is staged.",
    points: [
      {
        icon: "house",
        title: "Frontages that open onto the pavement",
        body: "Around the Ends many houses give straight onto the footway with no drive to work from. We stage a clearance in stages rather than emptying everything into the street, keeping the pavement usable while the load goes out in runs.",
      },
      {
        icon: "truck",
        title: "Coaching entrances and rear yards",
        body: "Plots in the Old Town often run back end-on to yards reached through old coaching entrances that were never sized for a modern vehicle. Measure the width and height of the entrance before we quote, because it decides whether we work from the yard or from the road.",
      },
      {
        icon: "clock",
        title: "Kerbside spaces that do not turn over",
        body: "Parking around the Ends has no time limit, so spaces free up slowly and a full-day clearance cannot assume one outside the door. We plan for a longer carry and, on bigger houses, for the vehicle to be reloaded away from the property.",
      },
      {
        icon: "building",
        title: "Cellars, attics and three floors",
        body: "A cellar and two floors above ground turn one load into several trips up and down a staircase that may be original and narrow. Tell us how many floors are in use and whether anything is stored below ground, and we will bring the right number of people.",
      },
      {
        icon: "shield-check",
        title: "Listed does not mean untouchable — it means careful",
        body: "Listing controls what is fixed to a building, not what is inside it, so contents and loose fittings can be cleared as normal. We protect floors and door frames on the way out and leave anything that forms part of the fabric exactly where it is.",
      },
      {
        icon: "key",
        title: "When the keys come from a firm",
        body: "Executor-led clearances often mean keys held by a solicitor or an agent, an alarm code from someone else and a fixed window in which the house can be open. Give us the contact and the window and we will arrange it directly rather than through the family.",
      },
    ],
  },
  beforeAfter: {
    heading: "Before and after a Beaconsfield house clearance",
    intro:
      "Real photographs from our own jobs only. We do not use stock or generated images to show work we have done.",
  },
  why: {
    heading: "Why choose AM Rubbish Clearance in Beaconsfield",
    capsule:
      "You are letting a team into a family house and, in law, you stay responsible for where its contents end up. Both are worth checking before anyone is booked.",
    points: hcProofPoints(
      basedInPoint(
        "We cover the Old Town, the New Town and Holtspur from our base in Datchet, so a Beaconsfield clearance is ordinary local work rather than a job we travel out for.",
      ),
    ),
    image: img.clearedGarage,
  },
  faq: {
    heading: "House clearance in Beaconsfield — frequently asked questions",
    intro: "Cost, access, listed buildings and probate questions specific to Beaconsfield properties.",
    items: [
      {
        question: "Does a period or older house cost more to clear?",
        answer:
          "No. The price follows how much comes out, not the age of the house. What does affect it is the carry: a cellar, three floors or a long route out takes longer, and that time is counted in the quote you agree rather than added afterwards. We survey period houses free of charge before quoting so there is no guesswork on either side.",
      },
      {
        question: "How do you work with executors and solicitors?",
        answer:
          "We quote in writing from photographs, take instructions from a single named contact and arrange access with whoever holds the keys. Nothing is removed outside what that quote describes, so the estate has a clear record of what was agreed.",
      },
      {
        question: "Do I need permission to clear a listed house in the Old Town?",
        answer:
          "Clearing contents and loose fittings needs no consent, because listing controls the fabric of a building rather than what is inside it. Anything fixed and part of that fabric — panelling, fireplaces, fitted joinery — should stay in place until you have taken advice from the council's conservation team.",
      },
      {
        question: "How do you clear a house with no driveway on one of the Ends?",
        answer:
          "We stage it: the vehicle stands in the nearest legal space and the contents come out in runs, so the pavement stays passable and nothing is left standing outside. Where a rear yard is reachable through a coaching entrance we will use that instead, if the entrance is wide enough.",
      },
      {
        question: "Can you clear a cellar or a house on three floors?",
        answer:
          "Yes, and both are common here — cellar contents come up first, then the house is worked from the top floor down. Tell us how many floors are in use when you send photographs so the right size team turns up.",
      },
      {
        question: "Can items be set aside for a valuer, an auction house or a charity?",
        answer:
          "Yes. Point them out before the day, or mark them in the room, and we will work around them rather than load them — we do not value, buy or sell anything ourselves.",
      },
      {
        question: "How much do we need to sort out before you arrive?",
        answer:
          "Nothing has to be boxed, bagged or sorted — that is part of the job. The only thing worth doing first is separating what the family is keeping, ideally into one room, so there is no doubt on the day.",
      },
      {
        question: "Can a large house be cleared over more than one day?",
        answer:
          "Yes, and on a full period house with restricted parking that is often the sensible way to do it. We agree which rooms are cleared in which visit, and the property is left secure between them.",
      },
      {
        question: "The house has stood empty for a long time — is that a problem?",
        answer:
          "No, empty houses are a normal part of probate work and damp, dust or damaged furniture do not change how we quote. Tell us if you have seen anything hazardous, because there are materials we are not permitted to remove and we will say so before we quote.",
      },
    ],
  },
  related: {
    heading: "Related services and areas",
    intro:
      "House clearance is one part of what we do in Beaconsfield. These pages cover the rest, and the same service in the towns nearby.",
    items: relatedLocalLinks("beaconsfield"),
  },
  cta: {
    heading: "Need a house clearance in Beaconsfield?",
    subheading: "Send photos, get a price.",
    body: "Photographs of the rooms, the cellar and the staircase are enough for a firm quote. Free quotations, licensed disposal, and no obligation to book.",
  },
};

export default beaconsfieldHouseClearance;
