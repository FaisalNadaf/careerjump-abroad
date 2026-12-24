# CareerJump: International Executive Education

A multi-page React site for CareerJump's international executive education
founding waitlist. Every page is prerendered to its own HTML file at build time.

**Stack:** React 19, TypeScript, Vite 7, and plain CSS with design tokens. It has
no UI or animation libraries; motion uses CSS plus one shared
`IntersectionObserver`. Fonts (Newsreader, Hanken Grotesk) are self-hosted in
`public/fonts`, so pages make no third-party requests.

## Getting started

```bash
npm install
cp .env.example .env   # then set VITE_WAITLIST_ENDPOINT to your Apps Script URL
npm run check:waitlist # confirms the URL points at apps-script/Code.gs
npm run dev            # http://localhost:5173
npm run build          # type-check, build and prerender every page to dist/
npm run preview        # serve the production build
```

## Configuration

| Variable                 | Purpose                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `VITE_WAITLIST_ENDPOINT` | Web app URL of `apps-script/Code.gs`, which saves registrations to a Google Sheet. Setup: [docs/waitlist-backend.md](docs/waitlist-backend.md#google-sheet-setup). |
| `VITE_SITE_URL`          | Production origin. Adds canonical links, `og:url`, absolute social-image URLs, structured data, `sitemap.xml` and a `Sitemap:` line in `robots.txt` at build time. |
| `VITE_GOOGLE_SITE_VERIFICATION` | Optional Search Console code (the `content` value of Google's meta tag). |

## Structure

```
apps-script/               Google Apps Script backend: saves waitlist registrations to a Google Sheet
scripts/                   prerender.mjs (writes each page's HTML, 404.html and sitemap.xml),
                           check-waitlist-endpoint.mjs (npm run check:waitlist)
index.html                 page template; `home:start/end` blocks are removed from other pages
public/
  brand/                   CareerJump, Cubiccode and BIFT logos
  media/hero/              hero video (desktop 1280w + mobile portrait crop) and posters
  media/destinations/      7 destination clips (540×900, H.264) and posters
  images/{benefits,programmes,cta}/   AVIF / WebP / JPEG at responsive widths
  images/site/             page photos (founders, offices, countries, study); listed in src/data/photos.ts
  images/logos/            client and employer logos on the About page; listed in src/data/partnership.ts
  og-image.jpg, favicon.ico, apple-touch-icon.png, site.webmanifest, robots.txt
src/
  routes.ts                every page: path, title, description
  pages/                   one component per page; pages/articles/ holds article bodies
  data/partnership.ts      brochure figures and their sources; data/profile.ts holds the company profile text
  styles/showpieces.css    feature sections in AboutSections, GroupRecord, Scope and SubjectPanels;
                           the maps (public/images/world-map*.svg) are drawn from Natural Earth data, India edition,
                           which shows India’s borders as India recognises them
  entry-server.tsx         prerendering and structured data
  components/              Navbar, Hero, Destinations, Benefits, Programmes, FinalCta, Footer,
                           Page (header, sections, photo cards), Photo, Slider
  components/waitlist/     context (open + prefill), inline form section, fields, schema and validation
  data/                    company facts, photos (alt text and sizes), articles, programme areas, destinations, benefits, form options, dial codes
  services/waitlist.ts     submission client (timeout, response checks, error mapping)
  hooks/                   media-query / reduced-motion, scroll reveal
  styles/                  tokens.css (colour, type scale, radius, shadows, spacing, motion), base.css,
                           loader.css (self-contained loading screen styles)
```

## Loading screen

- The animated CareerJump intro lives in `index.html` (`#loader`) with styles in
  `src/styles/loader.css`, so it paints before the app bundle runs.
- It shows on the homepage only, once per browser tab.
- It shows for 1.4s from navigation start, then lifts (`DURATION_MS` in the script in
  `index.html`; the intro timings in `loader.css` are paced to fit). It does not wait for the app.
- On a slow connection, when less than half of that time is left, it is skipped and the page shows at once.
- It is skipped for visitors who prefer reduced motion and is never shown without JavaScript.
- To remove it, delete the `#loader` block, the loader stylesheet link and the intro part of the
  script from `index.html`.

## Waitlist form

- The form is a section on the homepage (`#waitlist`) and on `/join-the-waitlist/`.
- Selecting a programme in the catalogue preselects *Preferred Programme*;
  selecting a destination preselects *Preferred Country or Region*.
- It has 3 steps, ending with a required consent and an optional consent to
  share details with partner universities. Required fields follow the brief: name, email,
  phone, location, designation and consent. To make another field mandatory, set
  `required: true` on it in `src/components/waitlist/schema.ts`.
- Registrations are saved to a Google Sheet by `apps-script/Code.gs`. Success
  is shown only after the script confirms the save. See
  [docs/waitlist-backend.md](docs/waitlist-backend.md).

## Where each topic lives

Each topic has one page. Other pages link to it instead of repeating it.

| Topic | Page |
| --- | --- |
| Founders, vision, objectives, group companies, target countries | About (`#leadership`, `#vision`, `#objectives`, `#group`, `#reach`) |
| Career benefits, destinations | Home |
| Steps for professionals, who programmes are for | How It Works |
| Benefits, audience figures, who does what, pilot, partnership steps, enquiry form | For Universities (`#gains`, `#audience`, `#stages`, `#options`, `#start`, `#enquiry`) |
| Proposed programmes and subjects | Programme Areas |
| Topics and questions for one area | That area’s page |
| Fees, foreign payments, employer support, study plans, MBA comparison | One guide each in Insights; other pages link to it |
| Code of conduct, academic integrity, use of university names | Quality and Compliance |
| What data is collected, stored and shared | Privacy Policy |

Sections run in the order a visitor needs them: what it is, what it covers, proof, then the
action to take. Section backgrounds alternate white and beige on every page. This is automatic for
any section with the `tone` class (`Section` adds it), so sections can be moved freely. When you
move a photo section, check that its `flip` prop still alternates the photo side.

The waitlist form is on Home and on Join the Waitlist. The partner pack PDF links to
`for-universities/#enquiry`, so keep the enquiry form there.

## Adding a page or article

1. Add an entry to `src/routes.ts` (articles: `src/data/articles.ts`).
2. Create the component in `src/pages/` (articles: `src/pages/articles/`).
   For an article, also import it in `src/pages/Article.tsx`.
3. Run `npm run build`. The page, its tags, its share image and its sitemap entry are generated.

When the text of a page really changes, change its `updated` date in `src/routes.ts` (articles:
`updated` in `src/data/articles.ts`). It goes into the sitemap, and search engines ignore dates
that are not true.

## Search and speed

- Long text for the programme area pages is in `src/data/programmeDetails.ts`, which only those
  pages download. Write each area from scratch; no sentence should appear on two pages.
- The heading font has small "core" files (`src/styles/fonts.css`) with weights 400 and 500 only.
  Another weight needs a new core file, cut from the full file with fontTools.
- The hero posters are AVIF with WebP as the fallback. If you replace one, replace both files.
- Addresses from the old job board are answered in `public/.htaccess`.

Do not use `style={...}` for anything visible on first load: the security policy
blocks style attributes in prerendered HTML. Use CSS, or `src/lib/styleRef.ts`.

The demand snapshot stays hidden until real totals are entered as `DEMAND` in
`src/data/company.ts`.

## Security

- Production builds include a strict Content-Security-Policy (no
  `'unsafe-inline'`); see [docs/deployment-security.md](docs/deployment-security.md)
  for the headers your host must add and the pre-launch owner checklist.
- Every `VITE_*` variable is public (compiled into the bundle). Never put a
  secret in one. `.env` files are git-ignored; copy `.env.example`.
- The form sends anti-abuse signals (`hp`, `elapsed_ms`) and blocks answers
  that start like spreadsheet formulas; `apps-script/Code.gs` enforces both again
  on the server.

## Content guardrails

Do not add university names, logos, fees, durations, start dates, accreditation
or guaranteed outcomes until they are confirmed. The footer's partnership
disclosure must stay.

## Media credits

- Destination videos and photography come from Pexels and Unsplash under their
  free licences, which don't require attribution. Sources and authors are listed
  in `video-credits.json` and `image-credits.json`.
- The hero video, logo and favicon are existing CareerJump assets.

## Partner pack

`public/downloads/careerjump-partner-pack.pdf` is printed from
`docs/partner-pack/partner-pack.html`. Its facts repeat `src/data/company.ts`,
`src/data/partnership.ts` and the For Universities page, so change them together.
To rebuild it, open the HTML file in Chrome and choose Print, Save as PDF, with
no margins or headers and with background graphics on.
