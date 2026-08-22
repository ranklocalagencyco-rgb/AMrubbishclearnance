/**
 * Areas hub (/service-areas) — page meta and the one-sentence card line per area.
 *
 * Each `line` is a locally specific sentence drawn from that town's research brief
 * (research/{slug}.md) — never a generic sentence with the town name inserted. Names,
 * counties and paths are resolved from areas.ts at render time; the hub throws at build if an
 * area has no line, so a new area cannot ship with an empty card.
 */
import { business } from "../business";
import { fromPriceText } from "../pricing";

export const hubMeta = {
  title: "Areas We Cover | Rubbish Clearance Windsor and Berkshire",
  description: `Rubbish clearance and waste removal across Windsor, Berkshire, Buckinghamshire and Surrey — twelve local area pages, free quotations, from ${fromPriceText} a load. Licensed waste carrier.`,
  heading: "Areas We Cover",
  intro: `Licensed rubbish clearance for homes and businesses within around 30 miles of our ${business.baseArea} base, near Windsor. Choose your town for local pricing, access notes and council bulky-waste comparisons.`,
};

/** One research-derived sentence per area slug. Filled from research/{slug}.md. */
export const hubLines: Record<string, string> = {
  maidenhead:
    "The Royal Borough's biggest town — riverside flats, a town centre being rebuilt around the Elizabeth line, and a private rented sector that has grown by half since 2011.",
  staines:
    "Three towns in one: a town centre nearly half flats, a semi-detached suburb south of the railway and settled riverside streets at Laleham, all under Spelthorne.",
  ascot:
    "Large detached houses on their own plots, a split between the Royal Borough and Bracknell Forest, and permit-only parking on London Road.",
  beaconsfield:
    "A detached-house town in three parts — the listed Old Town Ends, the New Town shopping spine and post-war Holtspur — under Buckinghamshire Council.",
  langley:
    "Dense post-war Slough suburb — terraces, flats and short legal stops, where the local recycling centre turns vans away at a 1.7-metre barrier.",
  marlow:
    "A settled Thames-side town where nearly six in ten households have rooms to spare — big houses, big gardens, and a bridge limited to three tonnes that decides how every job is routed.",
  chertsey:
    "Three housing markets in one Runnymede town — a riverside centre of flats, terraced St Ann's and a detached rural south — where the bin round takes no bulky items at all.",
  datchet:
    "The village we work from — settled detached houses, 80 to 85% of it in a flood zone, and two recycling centres that between them will not admit a van.",
  egham:
    "The most heavily rented town we cover — a third of the centre in private tenancies, a council-built town centre of new flats, and car parks that stop a clearance vehicle at 2.10 metres.",
  "gerrards-cross":
    "Four in five homes in council tax bands G and H, seven in ten households with rooms to spare, and residential streets taken by station commuters before nine.",
  sunningdale:
    "One main road through the village with a level crossing on it, more than one home in five a flat, and a county line that shuts the nearest tips to Royal Borough households.",
  "virginia-water":
    "Private estate roads under an Act of Parliament, plots running from a third of an acre to twelve, basements bigger than the ground floor and gated entrances that decide the booking.",
};
