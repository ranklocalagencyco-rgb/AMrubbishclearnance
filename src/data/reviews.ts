/**
 * Customer reviews — VERIFIED CONTENT ONLY.
 *
 * Every entry below is a real, public Google review of A M Rubbish Clearance Ltd
 * (Google Maps CID 4485936366307449211), copied VERBATIM on 2026-08-21 with the
 * reviewer's public display name, star rating and date as shown on Google.
 * Spelling and punctuation are the reviewers' own - do not "tidy" them.
 *
 * Rules:
 *  - Never invent, merge or paraphrase a review. Add new ones only by copying from
 *    Google (or another named source) with author, date and rating as published.
 *  - `featured: true` marks the reviews shown on the homepage (six are shown);
 *    the rest are available for the reviews/service pages.
 *  - `googleRating` is the figure shown on the listing on the date in `checkedOn`.
 *    Refresh it when the count changes; never round up or guess.
 *  - No aggregateRating / Review schema is emitted. Google treats reviews copied
 *    from Google onto your own site as self-serving and ineligible for rich
 *    results, so the markup would add risk without benefit. UI text only.
 */
export interface Review {
  quote: string;
  author: string;
  location?: string;
  service?: string;
  source: "Google" | "Checkatrade" | "Trustpilot" | "Facebook" | "Email" | string;
  /** YYYY-MM-DD as published. */
  date?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Shown on the homepage when true. */
  featured?: boolean;
}

/** Live Google Business Profile rating, checked 2026-08-21 (5.0 from 122 reviews). */
export const googleRating = {
  value: 5.0,
  count: 122,
  checkedOn: "2026-08-21",
} as const;

/** Public Google Maps listing - "read all reviews" target. */
export const reviewsUrl: string = "https://www.google.com/maps?cid=4485936366307449211";

export const reviews: Review[] = [
  {
    quote: "Aron did a quick cheerful and professional job. At a fair price. Would use again.",
    author: "Ian Povey",
    source: "Google",
    date: "2026-06-18",
    rating: 5,
  },
  {
    quote:
      "On time and guy was friendly. Had some rubbish removed and garden looks better already. Thankyou so much. Would recommend and would use again.",
    author: "Pauline",
    source: "Google",
    date: "2026-05-27",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "Aron was excellent from the first contact to completion. He was punctual, organised and very professional, and worked quickly while still being careful and thorough. He completely took the stress and strain out of clearing our garage, leaving everything spotless at a very fair and competitive price. A pleasure to deal with and I wouldn’t hesitate to use him again.",
    author: "Julie Flower",
    source: "Google",
    date: "2026-02-17",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "Excellent service from AM Rubbish Clearance Ltd. Aaron was professional, punctual, and very efficient. He cleared all the rubbish quickly and left the area clean and tidy afterwards. Communication was clear from start to finish, and pricing was fair with no hidden costs. I would highly recommend AM Rubbish Clearance Ltd to anyone needing a reliable and hassle-free rubbish removal service.",
    author: "Franklin Amoateng",
    source: "Google",
    date: "2025-12-22",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "Moving to a new house and many carton and plastic from the moving fro throwing.away. Aron was very professional. In time, available and flexible to make things easy. We will work with him again. Thank you Aron!",
    author: "Mónica Martínez Reynst",
    source: "Google",
    date: "2025-12-21",
    rating: 5,
  },
  {
    quote:
      "I contacted A M rubbish Collector Ltd for commercial waste, Excellent job, Reasonable price.i will recommend you to friend and family. Thank you Aron",
    author: "Mehran Naderzadeh",
    source: "Google",
    date: "2025-12-15",
    rating: 5,
  },
  {
    quote:
      "Absolutely amazing service! I had a great experience with the company. Aron was so lovely, really friendly and professional from start to finish. Everything was handled with no issues at all, and he was super flexible with any changes I needed. After trying different clearance options in the past, I can say he’s definitely my new go to. Highly recommend!",
    author: "Moyin Forsythe",
    source: "Google",
    date: "2025-11-29",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "Fantastic service. Aron runs a brilliant business. Good pricing, great communication and utterly reliable. Very very highly recommended.",
    author: "peter clothier",
    source: "Google",
    date: "2025-11-22",
    rating: 5,
  },
  {
    quote:
      "Quick friendly service from Aron, removing some builders waste, for a reasonable price. Would use again!",
    author: "Rebecca VL",
    source: "Google",
    date: "2025-11-17",
    rating: 5,
  },
  {
    quote: "From getting a quote to removing waste, seamless, polite and courteous service. Thank you.",
    author: "Aqib Khan",
    source: "Google",
    date: "2025-11-12",
    rating: 5,
  },
  {
    quote: "Highly efficient friendly service. Recommended",
    author: "Paul McC",
    source: "Google",
    date: "2025-11-10",
    rating: 5,
  },
  {
    quote: "Really responsive, great service and flexible with pricing. Already discussed other works",
    author: "jon seabrook",
    source: "Google",
    date: "2025-11-05",
    rating: 5,
  },
  {
    quote: "Very helpful and reliable service",
    author: "Laura Clifford",
    source: "Google",
    date: "2025-10-30",
    rating: 5,
  },
  {
    quote: "Absolutely brilliant and efficient service",
    author: "Charlotte Wightman",
    source: "Google",
    date: "2025-10-20",
    rating: 5,
  },
  {
    quote: "Very quick and professional service. Good price compared to other competitors",
    author: "Zaheer Khan",
    source: "Google",
    date: "2025-10-20",
    rating: 5,
  },
  {
    quote: "Friendly efficient and prompt service.",
    author: "Alistair Napier",
    source: "Google",
    date: "2025-10-18",
    rating: 5,
  },
  {
    quote:
      "Aron provides an excellent service. He came the morning after I requested a commercial clearance, loaded up quickly, and all for a very competitive price. Highly recommended.",
    author: "James B",
    source: "Google",
    date: "2025-10-07",
    rating: 5,
    featured: true,
  },
  {
    quote:
      "Waste gone within 24 hours!! Very thorough and professional, would 100% use again and recommend to others.",
    author: "Bradley Spender",
    source: "Google",
    date: "2025-10-03",
    rating: 5,
  },
  {
    quote:
      "Excellent service. Aron and his team were prompt, reliable, efficient and very polite. It is never nice to see a home dismantled, but they made it as positive experience as possible. I can wholeheartedly recommend this company.",
    author: "Helen Kay",
    source: "Google",
    date: "2025-10-02",
    rating: 5,
    featured: true,
  },
  {
    quote: "Great service!",
    author: "Herve Bavazzano",
    source: "Google",
    date: "2025-09-09",
    rating: 5,
  },
];

/** Homepage selection: featured reviews first, newest first within each group. */
export const featuredReviews: Review[] = [
  ...reviews.filter((r) => r.featured),
  ...reviews.filter((r) => !r.featured),
];
