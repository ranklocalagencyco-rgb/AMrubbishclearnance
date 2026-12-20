/**
 * Privacy Policy — /privacy
 *
 * Website data flows, updated 20 December 2026:
 *   - one form (/contact) posting to formsubmit.co, fields: name, email, phone, postcode,
 *     service, message, photo attachments (accept="image/*", multiple)
 *   - optional GA4 after consent, with ad features and enhanced measurement off
 *   - fonts and images self-hosted
 *   - WhatsApp (wa.me/447857647238) is a client-confirmed enquiry channel
 *
 * Retention periods below are grounded where the law fixes them (waste transfer notes 2 years,
 * hazardous waste consignment notes 3 years, accounting records 6 years) and are a reasonable
 * default where it does not.
 *
 * OPEN ITEMS FOR THE CLIENT — deliberately NOT rendered as HTML comments, because those ship to
 * production. Resolve these, then edit this file:
 * NO ICO REGISTRATION NUMBER IS PUBLISHED — the client's instruction, 2026-08-22. Do not add one.
 * The ICO complaint route in section 11 is a different thing and must stay: telling people they can
 * complain to the ICO is a required disclosure under UK GDPR Article 13.
 *
 *   1. Email provider (Google Workspace / Microsoft 365 / other host) — named in section 7.
 *      Currently described generically; replace with the actual provider.
 *   2. Whether an accountant or bookkeeper sees customer records — section 7.
 *   3. FormSubmit's processing location and terms, for the transfers wording in section 8.
 *   4. Confirm the 12-month retention for unconverted enquiries suits how the business works.
 */
import { business, addressLine } from "../business";
import type { LegalPageData } from "./types";

const mailto = `<a href="mailto:${business.email}" class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm break-all">${business.email}</a>`;
const tel = `<a href="${business.phoneTel}" class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm tnum">${business.phone}</a>`;
const icoLink = `<a href="https://ico.org.uk" rel="noopener" target="_blank" class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm">ico.org.uk</a>`;
const cookiesLink = `<a href="/cookies" class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm">Cookie Policy</a>`;
const termsLink = `<a href="/terms" class="text-green-deep underline-offset-[0.2em] decoration-[1.5px] hover:underline hover:text-green-mid rounded-sm">Terms and Conditions</a>`;

export const privacyPage: LegalPageData = {
  path: "/privacy",
  heading: "Privacy Policy",
  title: "Privacy Policy",
  description: `How ${business.name} uses optional website analytics and handles your information when you request a quote or book a clearance.`,
  lead: "This policy explains what we do with personal information when you visit our website, ask us for a quote, book a clearance or contact us.",
  updatedISO: "2026-12-20",
  updatedDisplay: "20 December 2026",
  sections: [
    {
      heading: "Who we are",
      id: "who-we-are",
      blocks: [
        {
          type: "p",
          text: `${business.name} is the "data controller" for the information described in this policy. That means we decide what personal information is collected and what happens to it, and we are responsible for looking after it.`,
        },
        {
          type: "dl",
          items: [
            { term: "Company", detail: `${business.legalName}, a company registered in England and Wales, company number ${business.companyNumber}.` },
            { term: "Registered address", detail: addressLine },
            { term: "Email", detail: mailto },
            { term: "Phone", detail: tel },
            {
              term: "Waste carrier registration",
              detail: `${business.wasteCarrierRegistration} — ${business.wasteCarrierType}, on the Environment Agency public register.`,
            },
          ],
        },
        {
          type: "p",
          text: `If you have any question about this policy, or about anything we hold about you, email ${mailto} or call ${tel}. You will reach the people who run the business, not a call centre.`,
        },
      ],
    },
    {
      heading: "What this policy covers",
      id: "what-this-covers",
      blocks: [
        {
          type: "p",
          text: "This policy covers the personal information we handle when you use this website or deal with us in any other way — by phone, by text, on WhatsApp, by email, or in person on the day of a clearance.",
        },
        {
          type: "p",
          text: `It does not cover other companies' websites. Where we link out — to WhatsApp, to Google, to the Environment Agency register or to Companies House — those organisations have their own privacy policies, and following the link takes you outside our control. See our ${cookiesLink} for what that means in practice.`,
        },
      ],
    },
    {
      heading: "The information we collect",
      id: "information-we-collect",
      blocks: [
        {
          type: "p",
          text: "We ask for the information we need to price a job and arrive at the right place with the right vehicle. If you choose to allow analytics, we also measure how people use our website.",
        },
        {
          type: "dl",
          items: [
            {
              term: "Website use if you accept analytics",
              detail: "The pages you view, the referring site, your device and browser type, approximate location, cookie identifiers, contact link clicks and completed quote requests. We keep form answers, uploaded photos and contact details out of Google Analytics.",
            },
            {
              term: "Details you type into the quote form",
              detail: "Your name, email address, phone number, postcode, the type of clearance you need, and whatever you write in the message box.",
            },
            {
              term: "Photos you upload",
              detail: "Pictures of the items or the space to be cleared. These sometimes show the inside of a home, so we treat them carefully — see section 6.",
            },
            {
              term: "What you tell us on the phone, by text or on WhatsApp",
              detail: "The same sort of information, plus any notes we make so we can quote accurately and find the property on the day.",
            },
            {
              term: "Job and address details",
              detail: "The collection address, access arrangements (parking, stairs, gate codes), the date and time, and a description of the waste we removed.",
            },
            {
              term: "Payment and invoice records",
              detail: "The amount, the date and the method. We do not store card numbers.",
            },
            {
              term: "Correspondence",
              detail: "Emails, messages and notes of calls, including anything relating to a complaint or an insurance claim.",
            },
          ],
        },
        {
          type: "callout",
          text: "We do not buy marketing lists, we do not add you to a mailing list just because you contacted us, and we do not sell your information to anybody. Ever.",
        },
        {
          type: "p",
          text: 'We do not deliberately collect "special category" information — things like health details or religious beliefs. Occasionally a clearance involves circumstances you may choose to mention, such as a bereavement or an illness. If you tell us, we use it only to carry out the work sensitively, and we do not record more than we need.',
        },
      ],
    },
    {
      heading: "Why we use it, and our lawful basis",
      id: "why-we-use-it",
      blocks: [
        {
          type: "p",
          text: "UK data protection law requires us to have a specific reason — a lawful basis — for each thing we do with your information. Ours are:",
        },
        {
          type: "table",
          caption: "What we use personal information for and the lawful basis for each use",
          head: ["What we do", "Information used", "Lawful basis"],
          rows: [
            [
              "Improve our website and measure which contact options visitors use",
              "Page and visit data, cookie identifiers, contact clicks and quote confirmations",
              "Your consent, which you can withdraw in Cookie settings",
            ],
            [
              "Reply to a quote request",
              "Name, contact details, postcode, job details, photos",
              "Taking steps at your request before entering into a contract",
            ],
            [
              "Arrange and carry out a clearance",
              "Name, contact details, address, access and job details",
              "Performance of our contract with you",
            ],
            [
              "Keep waste transfer records",
              "Collection address, description of the waste, date",
              "Legal obligation — the waste duty of care under the Environmental Protection Act 1990",
            ],
            [
              "Invoice you and keep accounts",
              "Name, address, amount, payment record",
              "Legal obligation — company and tax law",
            ],
            [
              "Answer a phone, text or WhatsApp enquiry",
              "Phone number, message content, any photos you send",
              "Our legitimate interest in responding to people who contact us",
            ],
            [
              "Deal with a complaint, dispute or insurance claim",
              "The relevant job and correspondence records",
              "Our legitimate interest in defending the business, and establishing or defending legal claims",
            ],
            [
              "Keep the website working and secure",
              "Technical request data handled by our hosting provider",
              "Our legitimate interest in keeping the site available and protected from abuse",
            ],
          ],
        },
        {
          type: "p",
          text: 'Where we rely on "legitimate interests", we have considered whether our reason is fair to you and concluded that it is — responding to an enquiry you sent us, or keeping a record in case of a dispute, is what a reasonable person would expect. You can object to any of it: see section 11.',
        },
      ],
    },
    {
      heading: "Marketing",
      id: "marketing",
      blocks: [
        {
          type: "p",
          text: "We do not run email or text marketing campaigns. Asking us for a quote does not sign you up to anything.",
        },
        {
          type: "p",
          text: "If we ever contact a past customer about a service, we will only do so where the law allows it, and every message will carry a simple way to tell us to stop. You can also tell us at any time by replying to any message or emailing " + mailto + ", and we will act on it straight away.",
        },
      ],
    },
    {
      heading: "Photos you send us",
      id: "photos",
      blocks: [
        {
          type: "p",
          text: "Photos are the fastest way to get an accurate price, which is why we ask for them. They also tend to show more than the rubbish — the inside of a room, a garden, sometimes a vehicle registration or a house number.",
        },
        {
          type: "p",
          text: "So: we use your photos to quote and to plan the job, and for nothing else. We do not publish a photo of your property, your possessions or your clearance on our website, on social media or anywhere else unless you have specifically told us we may. The before-and-after images on this website are used with the customer's agreement.",
        },
        {
          type: "p",
          text: "Photos are deleted along with the rest of the enquiry or job record, on the timescales in section 9. If you want a photo deleted sooner, ask and we will remove it.",
        },
      ],
    },
    {
      heading: "Who we share it with",
      id: "who-we-share-with",
      blocks: [
        {
          type: "p",
          text: "We do not sell or rent your information. The following service providers and organisations may receive the details they need for the purposes explained here.",
        },
        {
          type: "dl",
          items: [
            {
              term: "Google Analytics",
              detail: "With your consent, Google processes visit and event data for us. Google receives your IP address to handle the request and derive approximate location. We use these reports to improve the site. We have turned off Google signals and advertising personalisation for this tag.",
            },
            {
              term: "FormSubmit — the website quote form",
              detail: 'The form on our contact page is delivered to our inbox by a third-party service, FormSubmit (formsubmit.co). Whatever you type into the form, including any photos, passes through that service on its way to us. If you would rather not use it, phone, text, WhatsApp or email us instead — the details are in section 1.',
            },
            {
              term: "Our email and phone providers",
              detail: "Your message has to be stored somewhere for us to read it. Our email and mobile providers hold that correspondence in the ordinary way.",
            },
            {
              term: "WhatsApp",
              detail: "If you message us on WhatsApp, that conversation is handled by WhatsApp under its own privacy policy. We use it because customers ask for it, but you are free to use any other channel.",
            },
            {
              term: "Our website host",
              detail: "This website is hosted on Cloudflare Pages, which serves the pages and protects the site from abuse.",
            },
            {
              term: "Licensed waste transfer stations and recycling facilities",
              detail: "We give them the information required on a waste transfer note — typically the collection address, the date and a description of the waste. This is a legal requirement, not a choice.",
            },
            {
              term: "Our accountant and insurer",
              detail: "Invoices and job records where they are needed for accounts, tax or a claim.",
            },
            {
              term: "Anyone we are legally required to give it to",
              detail: "For example the Environment Agency, HMRC, the police or a court, where there is a proper legal basis for the request.",
            },
          ],
        },
      ],
    },
    {
      heading: "Sending information outside the UK",
      id: "international-transfers",
      blocks: [
        {
          type: "p",
          text: "Some of the services we rely on — the form delivery service, WhatsApp, Google Analytics and our website host among them — are run by companies based outside the United Kingdom, so your information may be processed abroad.",
        },
        {
          type: "p",
          text: "Where that happens, the transfer is covered either by UK adequacy regulations, which recognise the destination country as having equivalent protection, or by the standard safeguards UK law provides for international transfers. If you would like details of the safeguards that apply to a particular service, email " + mailto + " and we will tell you.",
        },
      ],
    },
    {
      heading: "How long we keep it",
      id: "retention",
      blocks: [
        {
          type: "p",
          text: "We keep information for as long as we need it and no longer. Some of these periods are fixed by law; the rest are our own policy.",
        },
        {
          type: "table",
          caption: "How long each type of record is kept",
          head: ["Record", "How long", "Why"],
          rows: [
            [
              "Google Analytics event and user data",
              "Two months for event data and 14 months for user data. New activity restarts the user data period. Summary reports can remain available for longer.",
              "To see which pages help visitors get in touch and improve them",
            ],
            [
              "Enquiries that do not become a job",
              "12 months from your last contact with us",
              "So we can pick up where we left off if you come back to us, and answer any query about the quote we gave",
            ],
            [
              "Photos sent for a quote",
              "Deleted with the enquiry or job record they belong to",
              "They serve no purpose once the job is priced and done",
            ],
            [
              "Customer records for completed jobs",
              "6 years after the job",
              "The period in which a contract claim can normally be brought",
            ],
            [
              "Waste transfer notes",
              "At least 2 years",
              "Required by the waste duty of care regulations",
            ],
            [
              "Hazardous waste consignment notes, where any apply",
              "At least 3 years",
              "Required by the hazardous waste regulations",
            ],
            [
              "Invoices and accounting records",
              "6 years from the end of the financial year",
              "Company and tax law",
            ],
            [
              "Complaint and insurance records",
              "6 years after the matter is closed",
              "So we can deal with anything that comes back",
            ],
          ],
        },
        {
          type: "p",
          text: "When a retention period ends we delete the record, or anonymise it so it can no longer be linked to you.",
        },
      ],
    },
    {
      heading: "How we protect it",
      id: "security",
      blocks: [
        {
          type: "p",
          text: "This website is served entirely over an encrypted HTTPS connection, so anything you send through the quote form is encrypted in transit. Access to enquiries, job records and photos is limited to the people in the business who need it to do the work.",
        },
        {
          type: "p",
          text: "No system is perfectly secure, and we will not pretend otherwise. If a breach ever happened that put your rights at risk, we would tell you, and we would report it to the Information Commissioner's Office within the time the law allows.",
        },
      ],
    },
    {
      heading: "Your rights",
      id: "your-rights",
      blocks: [
        {
          type: "p",
          text: "You have the following rights over the information we hold about you. They are free to use, and using them will never affect the service you get from us.",
        },
        {
          type: "dl",
          items: [
            { term: "See what we hold", detail: "Ask for a copy of your personal information and an explanation of what we do with it." },
            { term: "Correct it", detail: "Have anything inaccurate or incomplete put right." },
            { term: "Have it deleted", detail: "Ask us to erase it, where we have no continuing reason or legal duty to keep it." },
            { term: "Restrict what we do with it", detail: "Ask us to pause using it — for instance while a dispute about its accuracy is sorted out." },
            { term: "Object", detail: "Object to us using your information where we rely on legitimate interests, and to any direct marketing at any time." },
            { term: "Take it elsewhere", detail: "Receive the information you gave us in a portable electronic format, or have us send it to someone else." },
            { term: "Withdraw consent", detail: "Where we relied on your consent for something, withdraw it at any time. That does not undo what was done beforehand." },
          ],
        },
        {
          type: "p",
          text: `To use any of these, email ${mailto} or call ${tel}. We will reply within one month. We may ask you to confirm who you are first, so that we do not hand your details to someone else.`,
        },
        {
          type: "callout",
          text: `If you are unhappy with how we have handled your information, please tell us first so we can put it right. You also have the right to complain to the Information Commissioner's Office at ${icoLink}, or on 0303 123 1113. You do not have to come to us first.`,
        },
      ],
    },
    {
      heading: "Cookies and website analytics",
      id: "cookies",
      blocks: [
        {
          type: "p",
          text: `Analytics is optional. Choose <strong>Reject analytics</strong> to keep it off. To withdraw your consent later, select <strong>Cookie settings</strong> at the bottom of any page and reject analytics. You can still request a quote or contact us. Our ${cookiesLink} lists the cookies and browser storage we use, what they do and how long they last.`,
        },
      ],
    },
    {
      heading: "Children",
      id: "children",
      blocks: [
        {
          type: "p",
          text: "Our services are aimed at adults, and we do not knowingly collect information about children. If you believe a child has sent us personal information, contact us and we will delete it.",
        },
      ],
    },
    {
      heading: "Changes to this policy",
      id: "changes",
      blocks: [
        {
          type: "p",
          text: "If we change how we handle personal information, we will update this page and change the date at the top. Where a change materially affects you, we will do more than that and tell you directly.",
        },
      ],
    },
    {
      heading: "How to contact us",
      id: "contact",
      blocks: [
        {
          type: "p",
          text: `For anything to do with your personal information, contact ${business.name} at ${mailto}, on ${tel}, or by post at ${addressLine}.`,
        },
        {
          type: "p",
          text: `Our ${termsLink} cover the clearance service itself — what our prices include, cancellation, and your rights if something goes wrong.`,
        },
      ],
    },
  ],
};
