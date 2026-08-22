/**
 * Shared model for the three legal pages (/privacy, /terms, /cookies).
 *
 * These render through `LegalPage.astro`, which wraps `UtilityPage` — noindex, no schema,
 * no hero, no sticky bar. Sections are auto-numbered and given stable `id`s so an individual
 * clause can be linked to or cited ("clause 7.2" style).
 *
 * `text` fields may contain inline HTML (<a>, <strong>, <em>) — it is our own copy, never user
 * input, and is rendered with set:html. Keep it to inline elements only.
 */

export type LegalBlock =
  /** Body paragraph. */
  | { type: "p"; text: string }
  /** Bulleted list. */
  | { type: "ul"; items: string[] }
  /** Numbered list — use only where the order genuinely matters (a process, a sequence). */
  | { type: "ol"; items: string[] }
  /** Term/detail pairs — for definitions and "who we share it with" style lists. */
  | { type: "dl"; items: { term: string; detail: string }[] }
  /** Data table. Scrolls horizontally on narrow screens. */
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  /** Boxed emphasis — the one thing a reader should take away from the section. */
  | { type: "callout"; text: string };

export interface LegalSection {
  heading: string;
  /** Anchor id, e.g. "information-we-collect" — kept stable so links do not rot. */
  id: string;
  blocks: LegalBlock[];
}

export interface LegalPageData {
  path: string;
  /** Visible H1 and breadcrumb label. */
  heading: string;
  /** <title> without the site-name suffix. */
  title: string;
  description: string;
  /** Standfirst under the H1. */
  lead: string;
  /** ISO date for <time datetime>. */
  updatedISO: string;
  /** Human-readable date shown to the reader. */
  updatedDisplay: string;
  sections: LegalSection[];
}
