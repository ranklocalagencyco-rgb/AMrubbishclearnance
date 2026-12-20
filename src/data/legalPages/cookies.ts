/** Keep these storage periods in sync with scripts/analytics.ts. */
import { business } from "../business";
import type { LegalPageData } from "./types";

const mailto = `<a href="mailto:${business.email}" class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm break-all">${business.email}</a>`;
const link = (href: string, text: string, external = false) =>
  `<a href="${href}"${external ? ' rel="noopener" target="_blank"' : ""} class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm">${text}</a>`;
const privacyLink = link("/privacy", "Privacy Policy");

export const cookiesPage: LegalPageData = {
  path: "/cookies",
  heading: "Cookie Policy",
  title: "Cookie Policy",
  description: "Choose whether to allow Google Analytics and see how we remember your choice.",
  lead: "You can use the whole website, get a quote and contact us with analytics switched off.",
  updatedISO: "2026-12-20",
  updatedDisplay: "20 December 2026",
  sections: [
    {
      heading: "Your choice",
      id: "the-short-version",
      blocks: [
        {
          type: "callout",
          text: "Google Analytics stays off until you choose <strong>Accept analytics</strong>. Choose <strong>Reject analytics</strong> to keep it off. You can change your choice at any time in <strong>Cookie settings</strong> at the bottom of each page.",
        },
        {
          type: "p",
          text: "If you withdraw consent, we stop sending new analytics events and remove our Google Analytics cookies from this browser. This does not undo earlier processing. Each device and browser has its own setting.",
        },
      ],
    },
    {
      heading: "What cookies are",
      id: "what-cookies-are",
      blocks: [
        {
          type: "p",
          text: "Cookies are small pieces of information saved by your browser. Websites can also save settings on your device using local storage and session storage.",
        },
      ],
    },
    {
      heading: "What we use",
      id: "what-we-set",
      blocks: [
        {
          type: "table",
          caption: "What this website stores in your browser",
          head: ["Name", "Purpose", "How long"],
          rows: [
            ["am.analytics.v1", "Remembers your choice in local storage, including a refusal.", "Valid for 180 days. We check for expiry on your next visit."],
            ["_ga", "Helps Google Analytics tell browsers apart if you agree.", "Up to 180 days"],
            ["_ga_7CE36M4HN4", "Groups activity into visits if you agree.", "Up to 180 days"],
            ["am.quote.pending", "With consent, a time in session storage helps us count a quote request once on the return page.", "Used for up to 15 minutes. Cleared on return, withdrawal or when the tab closes."],
          ],
        },
        {
          type: "p",
          text: `Google Analytics helps us see which pages people use, where visits come from and which contact options people choose. We count taps on phone, email and WhatsApp links and returns to the confirmation page after a quote request. A tap cannot tell us whether a call connected. Read ${link("https://policies.google.com/technologies/partner-sites", "how Google uses data from websites", true)}.`,
        },
      ],
    },
    {
      heading: "Hosting and security",
      id: "hosting-security",
      blocks: [
        {
          type: "p",
          text: "Cloudflare serves the website and helps protect it from abuse. It may set a security cookie to recognise a browser that has passed a security check. This can happen even if you reject analytics.",
        },
      ],
    },
    {
      heading: "Other browser storage",
      id: "other-storage",
      blocks: [
        {
          type: "p",
          text: "The choice and quote settings above hold no form answers, contact details or photographs. If your browser blocks storage, we may have to ask again on the next page.",
        },
      ],
    },
    {
      heading: "What loads on a visit",
      id: "self-hosted",
      blocks: [
        {
          type: "p",
          text: "We serve our own fonts and photos. We only load the Google Analytics tag if you agree. We do not use advertising cookies on this site.",
        },
      ],
    },
    {
      heading: "The quote form",
      id: "quote-form",
      blocks: [
        {
          type: "p",
          text: `FormSubmit delivers your request and any attached photos to our inbox when you send the form. We keep these details out of analytics. Our ${privacyLink} explains how we handle enquiries.`,
        },
      ],
    },
    {
      heading: "Links to other websites",
      id: "outbound-links",
      blocks: [
        {
          type: "p",
          text: "If you follow a link to WhatsApp, Google or another website, its own cookie and privacy policies apply there.",
        },
      ],
    },
    {
      heading: "Managing cookies in your browser",
      id: "managing-cookies",
      blocks: [
        {
          type: "p",
          text: "You can also delete cookies and site data in your browser settings. Clearing site data removes your saved choice. Use Cookie settings below if you just want to switch analytics off.",
        },
      ],
    },
    {
      heading: "Changes and questions",
      id: "if-this-changes",
      blocks: [
        {
          type: "p",
          text: `We will update this page if we change how we use cookies. If you have a question, email ${mailto}.`,
        },
      ],
    },
  ],
};
