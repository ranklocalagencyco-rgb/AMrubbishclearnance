## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Visual language (every page)

The homepage defines the look. Every other page — services, service areas, about, contact,
legal — is assembled from the same shared components so it reads as the same site by
construction. Do not design a new section style for a new page; bind the data to the kit.

### The page kit (`src/components/`)

| Component | Use it for | Notes |
| --- | --- | --- |
| `PageHero` | The hero of EVERY page | Full-bleed photo on charcoal, left-weighted scrim, eyebrow → H1 → lime tagline → lead → accent + outline CTAs. `size="display"` on the homepage only; `size="h1"` + `crumbs` on inner pages. Slots: `chip`, `after`. |
| `TrustBand` | Deep-green facts strip directly under the hero | Round `bg-white/10` icon badges, sage icons. 3–4 items, values from `business.ts` / `pricing.ts` / `reviews.ts`. Optional `note` (e.g. `business.sameDayLine`). |
| `ServiceCard` | Any card that links to a service | Image-top, round Deep Green icon badge, centred title, stretched link. Presentation (icon, image, blurb) comes from `src/data/serviceCards.ts` — never re-declare it. Title is an `h3` unless `headingLevel={2}` says otherwise; pass 2 only where the grid has no section `h2` above it (the services hub), or the heading outline skips a level. |
| `ProofPanel` | "Why choose AM" on any page | Charcoal, photo bleeding in from the right, H2 + lime `accent` line, 2-col icon-badge points, slot for extra proof (links, duty-of-care aside). |
| `ClosingCta` | The last section of EVERY page | Charcoal, branded van bleeding in from the right (`hero-branded-van.jpg` by default — the cropped, approved photo), H2 + lime `accent`, accent + outline buttons, hours · email line. |
| `WhatsAppLink` | The "WhatsApp photos for a fast quote" link | `tone="dark"` on charcoal, `tone="light"` on white/off-white. |
| `Section`, `SectionHeading`, `Button`, `Icon`, `service/Breadcrumbs` | Everything in between | `Section bg` is the only way to set a section background. |
| `PriceMatrix`, `service/PricingQuote` | The pricing story on every page | `/prices` is the one place the whole price list lives. `PriceMatrix` renders the Service / Price (from) / Basis groups from `pricesPage.ts`; `PricingQuote` is the survey band every page except wait and load uses in place of `PricingTable`. Neither ever types a figure — both read `pricing.ts`. |
| `home/LoadPriceTable`, `service/ExtrasTables` | The four load prices and the itemised extras | Extracted from `home/PriceBand` and `service/PricingTable` so `/prices` and the homepage show the same numbers from one source. |
| `BeforeAfterCompare`, `PhotoGrid` | Job photography as proof | `BeforeAfterCompare` is the draggable curtain and throws unless BOTH frames are `kind: "real"`. `PhotoGrid` is a captioned grid that makes NO before/after claim, for single frames and honest mid-job shots; its `GalleryPhoto` type is `kind: "real"` only, so an AI image cannot compile into it. Both are bound by `src/data/galleryPage.ts` on `/gallery`. |
| `QuoteForm` | The quote request form (/contact) | formsubmit.co POST, client-side validation, `_next` → /thank-you. Config in `src/data/contactPage.ts`; the endpoint must be confirmed before deployment. |
| `BusinessDetails` | Address / phone / WhatsApp / email / hours card | Everything read from `business.ts`. `level="h2"` when it is its own section. |
| `AreaGrid` | The 12-area link list + "View all areas" | Used on /about and /contact; names from `areas.ts`. |
| `UtilityPage` | The noindex pages (/thank-you, /terms, /privacy, /cookies) | Breadcrumbs → H1 → slot → back link. `noindex`, no schema, no hero, no ClosingCta, no sticky bar. |
| `area/AreaPage` | Every `/service-areas/{slug}` page | One-line page files: `<AreaPage data={slug} />`. Data in `src/data/areaPages/{slug}.ts` (model in `types.ts`, helpers in `shared.ts`); every local claim traces to `research/{slug}.md`. Renders AreaHero → FactsStrip → LocalContext → PricingQuote → ServicePriority → ProcessSteps → AccessLogistics → PropertyContext → WhyChooseService → AreaServiceLinks → ServiceFAQ → NearbyAreas → ServiceCTA. |
| `area/AreaHero`, `LocalContext`, `ServicePriority`, `AccessLogistics`, `PropertyContext`, `AreaServiceLinks`, `NearbyAreas` | Area-page sections | Thin bindings of the kit (PageHero, Section, ServiceCard, icon-badge lists). `ServicePriority` throws unless all eight services appear once. `AreaHero` takes optional `eyebrow` / `heading` / `tagline` overrides so the local house-clearance pages can lead with the service instead of the county. |
| `area/AreaCard` | Area cards on `/service-areas` | ServiceCard family without the photo: county, H3 town, one research-derived sentence (`areaPages/hub.ts`), "View [Town]". |
| `area/HouseClearancePage` | Every `/service-areas/{slug}/house-clearance` page | One-line page files: `<HouseClearancePage data={ascotHouseClearance} />`. Data in `src/data/houseClearancePages/{slug}.ts` (model in `types.ts`, helpers in `shared.ts`); gated on `hasHouseClearancePage` in `areas.ts` and on `research/{slug}.md`. Renders AreaHero (service eyebrow) → FactsStrip → NeedSection → PricingQuote → IncludedTable → SensitiveClearance → ProcessSteps → AccessLogistics → BeforeAfterProof → WhyChooseService → ServiceFAQ → RelatedLocalLinks → ServiceCTA. Throws on fewer than 8 FAQs or 8 included rows. Schema is a four-level breadcrumb (Home > Areas We Cover > [Area] > House Clearance) plus Service + WebPage + FAQPage — never a second LocalBusiness. |
| `area/RelatedLocalLinks` | "Related services and areas" on a local house-clearance page | `NearbyAreas` card idiom, mixing the parent area page, service pages and the sibling local pages. Links built in `houseClearancePages/shared.ts` from `areas.ts` / `services.ts` — never typed in the component. |

Service-page sections in `src/components/service/` are reused by area pages and by the local
house-clearance pages: `PricingTable` takes an optional `ctaText` line above its buttons and
`ProcessSteps` an optional local `note` rendered under the three steps.

Homepage components in `src/components/home/` are thin bindings of the kit (`Hero` → `PageHero`,
`TrustStrip` → `TrustBand`, `WhyChoose` → `ProofPanel`, `FinalCta` → `ClosingCta`). If a kit
component changes, the homepage changes with it — that is intended. Check the homepage after
editing any kit component.

### Page rhythm

Hero (charcoal photo) → TrustBand (deep green) → content sections alternating `white` /
`off-white` / `sage` → ProofPanel (charcoal) where the page argues for the company → ClosingCta
(charcoal). Two charcoal sections never sit next to each other; separate them with a light
section. `bg="sage"` is reserved for real before/after photography and quiet evidence blocks.

Two deliberate exceptions, both from the client brief:

- **/about** ends with a soft inline CTA (`Section bg="muted" padding="tight"`: primary + phone
  buttons, same-day line, WhatsApp link) instead of `ClosingCta`, and its `PageHero` passes
  `ctas={false}`. It is an informational page; the trust band and the process panel carry the
  proof.
- **/contact** has no `ClosingCta` at all — it is the funnel endpoint every other CTA points to.
  The hero CTAs are Call (accent) + "Request a quote online" (outline → `#quote-form`), the
  `TrustBand` says how a job is priced and links to `/prices` (it used to carry the four load
  prices — do not put them back), and `BaseLayout` gets
  `actionBarQuoteHref="#quote-form"` so the sticky mobile bar scrolls to the form.

Noindex pages use `UtilityPage` and nothing else from the kit.

### Colour rules

- Lime (`green-lime`) is an accent on charcoal only: hero tagline, H2 accent lines, eyebrows on
  charcoal, small icons on charcoal. Never lime text on white or off-white.
- Lime backgrounds (the `accent` button) always carry `ink` text. Never white text on lime.
- On white/off-white, links and eyebrows are `green-deep`; icon badges are `bg-green-deep text-white`.
- On deep green, badges are `bg-white/10 ring-1 ring-white/20 text-sage`.
- Body copy on charcoal is `text-white/80`; leads `text-white/85`.

### Typography

`font-display` for headings, `text-eyebrow` for eyebrows, `text-h2`/`text-h3`/`text-lead`/`text-small`
utilities for everything else. Heading sizes are set inside the kit — do not override them per page.
Keep H2s short enough to hold in two lines at `max-w-[16ch]`; push the qualifier into the lime
`accent` prop.

### Buttons and CTAs

- External links (EA register, Companies House) use `Button external` / `target="_blank" rel="noopener"`.
- Exactly one `accent` button per section; its partner is `outline` (on charcoal) or `secondary`
  (on light backgrounds). Phone buttons use `icon="phone"` and `ariaLabel`.
- Button labels come from `navigation.ts` (`primaryCta`) or `business.ts` (`Call ${business.phone}`).
- No trailing slashes on any href. Same-day wording is only `business.sameDayLine`.

### Images

- Real photographs are preferred everywhere. AI images (`kind: "ai"` in `servicePages/images.ts`)
  are atmosphere only: never captioned or described as a real job, place or customer.
- The branded van is only ever `hero-branded-van.jpg` (cropped). Never use the uncropped original
  or the manifest image `branded-clearance-van-01`.
- Always `astro:assets` `<Image>`/`<Picture>` with `widths` + `sizes`; hero images eager +
  `fetchpriority="high"`, everything else lazy.
- `/gallery` is the one page that shows the whole photograph library, and
  `src/data/galleryPage.ts` is the file to read before adding a photograph anywhere: it records
  which frames are barred and why. Two are barred outright — pair-03 (a neighbouring
  business's signage is legible) and the pair-16 after frame (a London borough's bin) — along
  with the three delivery photos never registered in `images.ts`. A frame that was taken
  part-way through a job may be shown, but only in `PhotoGrid` and only with a caption that
  says so; it must never go behind a before/after wipe.

### Copy and data

- NAP, hours, licence, WhatsApp and email come from `src/data/business.ts`. Never type them in a
  component or page.
- Prices from `src/data/pricing.ts` only. Ratings/review counts from `src/data/reviews.ts` only.
- **The published load prices describe wait and load, and nothing else.** Only a page whose data
  sets `pricing.mode: "table"` may render `PricingTable`; every other service, area and local page
  uses `PricingQuote`, which says the job is quoted after a free survey or from photos and links to
  `/prices`. Clean soil and clean hardcore are the one published exception, priced per load or ton.
  Never state or imply a fixed price for a service that is surveyed, and never tell a customer how
  many loads their job will be (client instruction, 23 Aug) — no "a three-bed is usually two
  loads", in a capsule, an FAQ answer or a body paragraph. Basis wording is fine: "priced by the
  load" and "we confirm the number of loads when we quote" describe how the figure is worked out
  rather than predicting a job we have not seen. `pricesPage.ts` throws at build time if a service
  in `services.ts` is missing from the price matrix.
- Do not invent awards, accreditations, guarantees, job volumes, environmental claims, branches,
  case studies or testimonials. Unverified client facts stay marked `CONFIRM WITH CLIENT`.
- Schema: no `ProfessionalService`; `FAQPage` only when the FAQ is visually rendered.

### Before shipping a page

`npx astro check` (0/0/0) → `npm run build` → screenshot at 1440 and 500 and compare with the
homepage: same hero, same trust band, same card, same charcoal panels. If something needed a
new one-off style, move it into the kit instead.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
