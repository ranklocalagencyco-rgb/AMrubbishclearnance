/**
 * Cookie Policy — /cookies
 *
 * VERIFIED AGAINST THE BUILT SITE, 2026-08-22. Every claim below was checked against dist/:
 *   - no document.cookie, localStorage or sessionStorage anywhere in the shipped JS
 *   - no gtag / GTM / GA / fbq / hotjar / clarity / plausible / fathom / matomo
 *   - no iframes, no embedded maps, no embedded video, no social widgets
 *   - fonts self-hosted (archivo-variable.woff2, public-sans-variable.woff2); images self-hosted
 *   - the only third-party hosts in the HTML are outbound <a href> targets plus the quote form's
 *     action, https://formsubmit.co/... — none of which load anything into the page
 *
 * Because the site sets no cookies and uses no non-essential storage, no PECR consent banner is
 * required. That is a real and unusual competitive point, so the page leads with it.
 *
 * IF ANYTHING CHANGES — adding Google Analytics, a Google Maps embed, a chat widget, a Meta pixel,
 * a review widget or a YouTube embed — this page is WRONG the moment that ships, and a consent
 * banner becomes legally required. Update this file in the same commit.
 */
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
  description:
    "This website sets no cookies and runs no analytics, advertising or tracking scripts. What that means, and the one strictly necessary exception.",
  lead: "Most websites open with a banner asking you to accept cookies. This one does not, and this page explains why: we do not set any.",
  updatedISO: "2026-08-22",
  updatedDisplay: "22 August 2026",
  sections: [
    {
      heading: "The short version",
      id: "the-short-version",
      blocks: [
        {
          type: "callout",
          text: "This website sets <strong>no cookies</strong>. There is no analytics, no advertising, no tracking pixels and no social media widgets. Nothing about your visit is shared with a third party, and there is nothing here for you to consent to or opt out of.",
        },
        {
          type: "p",
          text: "That is unusual enough that it is worth being specific about, so the rest of this page sets out what we checked and what the few genuine exceptions are.",
        },
      ],
    },
    {
      heading: "What cookies are",
      id: "what-cookies-are",
      blocks: [
        {
          type: "p",
          text: "A cookie is a small text file a website asks your browser to store, so that it can recognise your browser again later. Cookies are useful — they keep you logged in and remember what is in a basket — but they are also the main way advertising networks follow people from site to site.",
        },
        {
          type: "p",
          text: "UK law treats them differently depending on what they are for. A cookie that is strictly necessary to deliver the service you asked for can be set without permission. Anything else — analytics, advertising, personalisation — needs your consent first, given freely and before the cookie is set.",
        },
      ],
    },
    {
      heading: "What this website sets",
      id: "what-we-set",
      blocks: [
        { type: "p", text: "Nothing. Specifically:" },
        {
          type: "table",
          caption: "Categories of cookie and whether this website uses them",
          head: ["Type of cookie", "Do we use it?", "What that means"],
          rows: [
            ["Analytics", "No", "We do not use Google Analytics or any alternative. We do not count or profile visitors."],
            ["Advertising and retargeting", "No", "No Meta pixel, no Google Ads tag, no remarketing. You will not be followed around the internet with our adverts."],
            ["Preference cookies", "No", "There is nothing to remember — the site has no login, no basket and no settings."],
            ["Social media cookies", "No", "No embedded feeds, share widgets or like buttons."],
            ["Strictly necessary", "See section 4", "Our host may set a short-lived security cookie. It carries no analytics or advertising role."],
          ],
        },
      ],
    },
    {
      heading: "The one possible exception: hosting security",
      id: "hosting-security",
      blocks: [
        {
          type: "p",
          text: "This website is hosted on Cloudflare Pages. Cloudflare's job is to serve the pages quickly and to keep the site available when it is targeted by automated abuse.",
        },
        {
          type: "p",
          text: "To do that, Cloudflare may set a short-lived, strictly necessary cookie to tell a genuine visitor apart from an automated bot — typically when it detects unusual traffic. It exists only for security, it does not track you between websites, and it is not used for analytics or advertising. Under UK law this category is exempt from the consent requirement, which is why you do not see a banner.",
        },
      ],
    },
    {
      heading: "Other browser storage",
      id: "other-storage",
      blocks: [
        {
          type: "p",
          text: "Cookies are not the only way a site can store data in your browser. We do not use the alternatives either: no local storage, no session storage, no IndexedDB, no fingerprinting, no tracking pixels in emails we send you.",
        },
        {
          type: "p",
          text: "The only JavaScript on this site handles the mobile menu, the FAQ toggles and validating the quote form before it is sent. None of it stores anything.",
        },
      ],
    },
    {
      heading: "Everything is served from our own domain",
      id: "self-hosted",
      blocks: [
        {
          type: "p",
          text: "Many sites leak data to third parties without meaning to, simply by loading a font, a map or a video player from someone else's server — your browser has to make a request there, which hands over your IP address and the page you were on.",
        },
        {
          type: "p",
          text: "We avoided that. The typefaces are self-hosted rather than loaded from Google Fonts. The photographs are ours and are served from this domain. There are no embedded maps, no embedded videos, no chat widget and no review widget. Loading a page on this site tells nobody but our host that you were here.",
        },
      ],
    },
    {
      heading: "The quote form",
      id: "quote-form",
      blocks: [
        {
          type: "p",
          text: "The form on our contact page is delivered to our inbox by a third-party form service. It does not run any script on this page and sets no cookies while you are browsing; it is involved only at the moment you press send, and only with what you typed into the form.",
        },
        {
          type: "p",
          text: `What happens to those details afterwards is set out in our ${privacyLink}. If you would rather not use the form at all, call, text, WhatsApp or email us instead.`,
        },
      ],
    },
    {
      heading: "Links to other websites",
      id: "outbound-links",
      blocks: [
        {
          type: "p",
          text: "Some of our pages link out — to WhatsApp so you can send photos, to our Google Business Profile for reviews and directions, to the Environment Agency register so you can verify our waste carrier licence, and to Companies House.",
        },
        {
          type: "p",
          text: "Those links are inert until you click them. Nothing is loaded from those sites while you are on ours. Once you follow one, you are on their website, subject to their cookie and privacy policies, and they will very likely set cookies of their own. That is outside our control.",
        },
      ],
    },
    {
      heading: "Managing cookies in your browser",
      id: "managing-cookies",
      blocks: [
        {
          type: "p",
          text: "You do not need to do anything for this site. But every major browser lets you see the cookies you have collected, delete them, and block them for the future — look under Settings, then Privacy.",
        },
        {
          type: "p",
          text: `Blocking cookies entirely will break parts of many other websites. If you want to understand the subject properly, the Information Commissioner's Office publishes plain-English guidance at ${link("https://ico.org.uk/for-the-public/online/cookies", "ico.org.uk", true)}.`,
        },
      ],
    },
    {
      heading: "If this changes",
      id: "if-this-changes",
      blocks: [
        {
          type: "p",
          text: "If we ever add analytics, an embedded map, a chat widget or anything else that sets a non-essential cookie, we will not do it quietly. We would put a consent banner in place first, so nothing is set until you agree to it, and we would update this page and the date at the top of it in the same breath.",
        },
        {
          type: "p",
          text: `Any question about this policy: email ${mailto} and ask.`,
        },
      ],
    },
  ],
};
