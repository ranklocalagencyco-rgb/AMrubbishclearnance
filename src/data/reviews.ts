/**
 * Customer reviews — VERIFIED CONTENT ONLY.
 *
 * This array is intentionally empty. Do not add reviews here unless they are real,
 * attributable reviews the client has permission to republish (e.g. copied verbatim
 * from Google with the reviewer's public first name). The homepage ReviewsSection
 * renders a clean placeholder until this array has entries; it never invents content.
 *
 * Example entry (keep commented until real reviews are supplied):
 *
 *   {
 *     quote: "…verbatim review text…",
 *     author: "First name",
 *     location: "Windsor",            // optional
 *     service: "House clearance",     // optional
 *     source: "Google",               // where the review was published
 *     date: "2026-06",                // optional, YYYY-MM
 *     rating: 5,                      // optional, only if shown in the source
 *   }
 *
 * No aggregateRating schema is emitted anywhere — that requires verified data and
 * platform-compliant markup; add it deliberately, not by default.
 */
export interface Review {
  quote: string;
  author: string;
  location?: string;
  service?: string;
  source: "Google" | "Checkatrade" | "Trustpilot" | "Facebook" | "Email" | string;
  date?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export const reviews: Review[] = [];

/** Optional public reviews URL (e.g. the Google Business Profile reviews link). Leave empty until confirmed. */
export const reviewsUrl: string = "";
