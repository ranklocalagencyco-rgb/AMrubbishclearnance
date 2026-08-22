# AM Rubbish Clearance

The marketing site for **AM Rubbish Clearance Ltd** (company 13539753) — a licensed waste
carrier serving Windsor, Berkshire and the surrounding areas.

Static Astro site, 33 routes: the homepage, eight services, a service-areas hub with twelve
area pages, three local house-clearance pages, about, contact, and the noindex utility and
legal pages.

## Running it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview  # serve the built output
```

Requires **Node ≥ 22.12.0** (`engines` in package.json).

## Deployment

Cloudflare Pages, built from this repository.

| Setting | Value |
| --- | --- |
| Production branch | `master` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(blank — the repo root is the Astro project)* |
| `NODE_VERSION` | `22.12.0` |

`NODE_VERSION` is not optional: the Cloudflare default is older than `engines.node`, and the
install step fails without it.

Two host files ship in `public/` and are Cloudflare-specific:

- `_headers` — a year of immutable caching for the content-hashed `/_astro/` output and the
  self-hosted fonts, plus `nosniff` / referrer / frame headers site-wide.
- `_redirects` — points `/sitemap.xml` at `sitemap-index.xml`.

`astro.config.mjs` sets `build.format: "file"`, which makes Astro emit `about.html` rather than
`about/index.html`. Cloudflare Pages serves that at `/about`, matching `trailingSlash: "never"`
and every canonical URL. The default directory format would make Pages redirect `/about` to
`/about/`.

## How the site is put together

Read [CLAUDE.md](CLAUDE.md) before changing anything. It is the design contract, and the short
version is:

- **Every page is assembled from the shared kit in `src/components/`.** Do not design a new
  section style for a new page — bind the data to the kit. If something needs a one-off style,
  move it into the kit instead.
- **Content lives in `src/data/`, never in components.** NAP, hours, licence and company numbers
  come from `business.ts`; prices from `pricing.ts`; ratings from `reviews.ts`.
- **Real photographs are preferred everywhere.** AI images are atmosphere only — never captioned
  or described as a real job, place or customer. The before/after sections take real photographs
  exclusively, and `BeforeAfterCompare.astro` throws at build time if handed anything else.
- **Nothing unverified gets published.** No invented awards, accreditations, guarantees, job
  volumes or testimonials. Unconfirmed client facts stay marked `CONFIRM WITH CLIENT`.

Before shipping a page: `npx astro check` (0 errors, 0 warnings, 0 hints) → `npm run build` →
screenshot at 1440 and 500 and compare against the homepage.

## Open items

- **The quote form endpoint has never been activated.** `src/data/contactPage.ts` posts to
  formsubmit.co, which swallows the first submission while it emails a confirmation link to the
  business address. Submit a test on the `*.pages.dev` URL and click that link *before* the
  custom domain goes live, or the first real enquiry is lost.
- The definitive "items we cannot take" list, whether card payment is accepted, and deposit terms
  are all still with the client.
