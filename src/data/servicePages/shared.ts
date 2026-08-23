/**
 * Copy fragments shared by every service page. Facts only — all from business.ts,
 * pricing.ts or the client confirmations recorded in am-rubbish-clearance-query-research.md.
 */
import { business } from "../business";
import { getArea } from "../areas";
import type { AreaLink, ProofPoint, ProcessStep } from "./types";

export const reg = business.wasteCarrierRegistration;

/** One-sentence trust line used in heroes and capsules. */
export const trustSentence = `We are a licensed waste carrier (registration ${reg}, which you can check on the Environment Agency public register) and fully insured.`;

/**
 * One-sentence cost line for capsules and FAQ answers on work that is priced after a survey,
 * which is everything except wait and load. It deliberately quotes no figure: the published
 * load prices describe a load, not a house, and repeating them here is what the client asked
 * us to stop doing. The numbers live on /prices — see src/data/pricesPage.ts.
 */
export const costSentence =
  "We price each job individually, from photos you send us or a free walk-round, and you get one fixed figure in writing before anything is moved — labour, loading, transport and licensed disposal included.";

/** Lime second line of every "Why choose AM" heading — allowed facts only. */
export const whyAccent = "Licensed, insured and local.";

/** Proof points rendered in every "Why choose AM" section — order = trust sequencing. */
export const standardProofPoints: ProofPoint[] = [
  {
    icon: "shield-check",
    title: "Licensed waste carrier",
    body: `Environment Agency registration ${reg} (${business.wasteCarrierType.toLowerCase()}). Check it yourself on the public register before you book anyone.`,
  },
  {
    icon: "clipboard-check",
    title: "Fully insured",
    body: "Insured for work inside homes and commercial premises, so you are covered while we carry, load and remove.",
  },
  {
    icon: "building-2",
    title: "Domestic and commercial",
    body: "One team for houses, flats, gardens, offices, shops and units — the same published prices apply to both.",
  },
  {
    icon: "truck",
    title: "Responsible disposal",
    body: "Everything we collect is taken to licensed waste facilities. As a registered carrier we are accountable for every load, and you can check our registration before you book.",
  },
  {
    icon: "leaf",
    title: "ULEZ and Euro 6 compliant vehicles",
    body: "Our vehicles meet current emissions standards, so we can collect inside low-emission zones.",
  },
  {
    icon: "clock",
    title: business.openingHoursShort,
    body: `${business.openingHoursDisplay}. ${business.sameDayLine}`,
  },
];

/** Default three-step process; pages override titles/bodies where the service differs. */
export const standardProcess: [ProcessStep, ProcessStep, ProcessStep] = [
  {
    title: "Send photos or call",
    body: "Message a few photos on WhatsApp, use the quote form or call us. That is enough for a firm price — no site visit needed for most jobs.",
  },
  {
    title: "We agree a price and a date",
    body: `We confirm the load size, any itemised extras and the access arrangements. ${business.openingHoursShort}. ${business.sameDayLine}`,
  },
  {
    title: "We load and remove it",
    body: "The team carries everything out, loads the vehicle and takes it away for licensed disposal. You do not need to be there if access is arranged.",
  },
];

/** Build area links from slugs; `houseClearance` points at the local house-clearance pages. */
export function areaLinks(slugs: string[], houseClearance = false): AreaLink[] {
  return slugs.flatMap((slug) => {
    const area = getArea(slug);
    if (!area) return [];
    if (houseClearance && area.hasHouseClearancePage) {
      return [{ label: `House clearance ${area.name}`, href: `${area.path}/house-clearance` }];
    }
    return [{ label: `Rubbish removal ${area.name}`, href: area.path }];
  });
}

/** Standard exclusions line — wording awaiting client sign-off. */
export const notAcceptedStandard =
  "We cannot take hazardous waste: asbestos, paint and other liquids, gas bottles, chemicals or clinical waste. If you are unsure about an item, ask when you send your photos and we will tell you before we quote.";
