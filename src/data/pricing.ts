/**
 * Published pricing — AM Rubbish Clearance Ltd.
 *
 * CLIENT-CONFIRMED 2026-08-21 (see am-rubbish-clearance-query-research.md, "PRICING DATA").
 * These are AM Rubbish Clearance's own prices and are safe to publish. The price card the
 * client supplied was branded "My House Clearance Company" — same operator.
 *
 * This file is the ONLY source of prices on the site. PricingTable.astro renders it on
 * every service page; never type a price into a page or component by hand, and never
 * invent a price that is not on this card. Services with no direct mapping (e.g. a full
 * house clearance) are "priced by load" — several loads, quoted from photos.
 */

export interface LoadPrice {
  /** Display label, e.g. "1/4 load". */
  label: string;
  /** Spoken form for prose and FAQ answers, e.g. "quarter load". */
  name: string;
  /** Share of the vehicle this load fills. The only source of the yardage figures. */
  fraction: number;
  /** Price in GBP. */
  price: number;
  /** Labour included, human-readable. */
  labour: string;
  /** Maximum weight in kg. */
  maxWeightKg: number;
}

export const loadPrices: LoadPrice[] = [
  { label: "1/4 load", name: "quarter load", fraction: 0.25, price: 130, labour: "15 mins", maxWeightKg: 250 },
  { label: "1/2 load", name: "half load", fraction: 0.5, price: 220, labour: "30 mins", maxWeightKg: 500 },
  { label: "3/4 load", name: "three-quarter load", fraction: 0.75, price: 300, labour: "1 hour", maxWeightKg: 750 },
  { label: "Full load", name: "full load", fraction: 1, price: 390, labour: "1 hour", maxWeightKg: 1000 },
];

/**
 * Capacity of the clearance vehicle, in cubic yards.
 *
 * CLIENT-CONFIRMED 2026-08-24: Halam asked for this on the price table so a customer can
 * gauge a part load against a skip they have hired before — "just so they can gauge what they
 * are getting from the volume of each part load". A full load IS the whole vehicle, so every
 * other figure on the site is this number multiplied by the load fraction. Change it here and
 * the table, the column and the footnote all move together; never type a yardage anywhere else.
 */
export const vehicleCapacityYards = 14;

/** "3.5 yards" / "14 yards" — the volume of one load, for comparison with skip hire. */
export const loadVolumeText = (load: LoadPrice) =>
  `${(load.fraction * vehicleCapacityYards).toLocaleString("en-GB")} yards`;

/** "14 yards" — the whole vehicle. */
export const vehicleCapacityText = loadVolumeText(loadPrices[loadPrices.length - 1]);

/** Defines the table column and states the vehicle fact in one line. */
export const vehicleCapacityLine =
  `Skip equivalent is the volume each load takes up: the clearance vehicle that attends holds ` +
  `the same as a ${vehicleCapacityYards} yard builders skip.`;

export interface PriceLine {
  item: string;
  price: string;
  note?: string;
}

/** Itemised surcharges on top of the load price. */
export const additionalCharges: PriceLine[] = [
  { item: "Mattress", price: "£30 single / £40 double / £45 queen or king" },
  { item: "Fridge or freezer", price: "£50 small or under-counter / £70 tall / £100 American-style" },
  { item: "Sofa or armchairs", price: "£35" },
  { item: "Extra labour", price: "£10 per 10 minutes", note: "Only if a job runs past the labour included in the load price." },
];

/** Heavy, clean materials priced per load/ton — shown on garden and commercial pages. */
export const specialistRates: PriceLine[] = [
  { item: "Clean hardcore", price: "£230 per load / ton", note: "Approx. 40 rubble sacks." },
  { item: "Clean soil", price: "£260 per load / ton", note: "Approx. 40 rubble sacks." },
];

/** Lowest published price — the "from £130" anchor used in heroes and capsules. */
export const fromPrice = loadPrices[0];
export const fullLoad = loadPrices[loadPrices.length - 1];

export const formatGBP = (n: number) => `£${n.toLocaleString("en-GB")}`;

/** "£130" */
export const fromPriceText = formatGBP(fromPrice.price);
/** "£130–£390" */
export const priceRangeText = `${formatGBP(fromPrice.price)}–${formatGBP(fullLoad.price)}`;

/** Plain-English summary of how pricing works — reused in capsules. */
export const pricingSummary =
  `Prices are by load size, from ${fromPriceText} for a ${fromPrice.name} (up to ${fromPrice.maxWeightKg} kg, ` +
  `${fromPrice.labour} of labour included) to ${formatGBP(fullLoad.price)} for a ${fullLoad.name} ` +
  `(up to ${fullLoad.maxWeightKg.toLocaleString("en-GB")} kg, ${fullLoad.labour} of labour included). ` +
  `Loading and disposal are included and there are no hidden charges.`;

/** "£390" */
export const fullPriceText = formatGBP(fullLoad.price);
/** "250 kg" / "1,000 kg" */
export const fromWeightText = `${fromPrice.maxWeightKg.toLocaleString("en-GB")} kg`;
export const fullWeightText = `${fullLoad.maxWeightKg.toLocaleString("en-GB")} kg`;

/* Named lines for prose — keeps every price in copy traceable to this file. */
export const mattressPrice = additionalCharges[0].price; // "£30 single / £40 double / £45 queen or king"
export const fridgePrice = additionalCharges[1].price; // "£50 small or under-counter / £70 tall / £100 American-style"
export const sofaPrice = additionalCharges[2].price; // "£35"
export const extraLabourPrice = additionalCharges[3].price; // "£10 per 10 minutes"
export const hardcoreRate = specialistRates[0].price; // "£230 per load / ton"
export const soilRate = specialistRates[1].price; // "£260 per load / ton"
