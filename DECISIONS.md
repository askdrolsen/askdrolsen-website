# Project decisions

What was decided for the new askdrolsen.com, why, and what is still open. Newest first within each section. Add an entry (with the date) in the same commit as any change it describes.

## Open questions

| Question | Status / default until decided |
| --- | --- |
| Contact form backend | Form shows a thank-you but sends nothing. Before launch: connect to a HIPAA-compliant form service (signed BAA, no tracking on the page) **or** remove the "What's been going on?" field. |
| Office hours | Footer uses Mon/Wed/Fri 8:30–5:30, Tue/Thu 8:30–5:00, weekends closed (from an earlier design system). Needs confirmation. |
| Larger portrait | `dr-olsen-portrait` is 300 × 346px. Need a 1000px+ original. |
| Cloudflare Pages | Not connected yet. Build `npm run build`, output `dist`. |
| Old WordPress URL redirects | Page list pulled into `docs/current-site-urls.md` with a planned target for each. Redirect file still to write. |
| **Blog (129 posts)** | The current site has 129 blog posts plus category/tag archives; the new sitemap has no blog. Options: migrate them (best for search traffic), merge the best into service/condition pages, or redirect. Not decided. |
| Current pages with no place in the new sitemap | Acupressure, Massage Therapy, Personal & Auto Accident Chiropractor, Survey, About landing page, Integrative Health, Chiropractor, Brain-Based Therapy. Suggested targets in `docs/current-site-urls.md`; needs a decision. |
| Practice profile links | Google Business Profile and social URLs for `site.sameAs` (structured data). |
| Legal pages | Privacy Policy, Notice of Privacy Practices, Accessibility: linked in the footer, not written. |
| Repo visibility | Repo is public. Fine for a website; can be made private in GitHub settings. |
| Vector logo | Only PNGs exist. An SVG original is wanted. |

## Design

**2026-12-02 · Bigger desktop header.** Logo 44 → 52px (the ring words on the emblem were too small), menu text 15 → 16px, header about 84px, Schedule button 48px. Fits without wrapping from 1100px up; the phone header is unchanged.

**2026-12-02 · Service hero on soft blue; photos capped at 420px.** The white Shockwave hero felt bare next to Our Approach (whose quote band adds blue early), so service heroes use `bg-sky`. The current site's photos are only 600px wide and looked soft at full column width, so hero and section photos are capped at 420px until higher-resolution originals arrive.

**2026-12-02 · The repo is the source of truth for the design.** `DESIGN.md` holds the rules, `src/styles/tokens.css` the values, this file the reasons. The claude.ai design system artifacts are snapshots. Every design change updates `DESIGN.md` / `DECISIONS.md` in the same commit.

**2026-12-02 · Shared section components.** Offer band, reviews, steps, FAQ and contact form are components used by every page, so one change updates the whole site.

**2026-12-02 · Service page template.** One layout (`ServicePage.astro`) plus one content file per service. Section order: hero with quick facts → what it is (photo + honest-expectation note) → steps → conditions (dark band) → benefits → $99 band → reviews → related services → FAQ → contact. First filled with the Shockwave draft.

**2026-12-02 · Mobile header switches below 1100px, not 900px.** Six dropdown menus, the logo and the Schedule button don't fit below about 1100px. Between 1100 and 1239px the header phone number is hidden.

**2026-12-02 · Sticky Call / Book online bar on phones and tablets.** Most ad traffic is mobile; keeps the two main actions within thumb reach.

**2026-12-02 · Full footer.** The Our Approach page's closing CTA is kept, followed by columns (address and directions, hours, About, Integrative care, Patients) and a legal row.

**2026-12-01 · Comparison graphic: keep the original.** A card-style alternative (rounded cards, steps in a column or row, bright check) was tried and rejected. The original stacked-card graphic stays, with its orange changed to gray.

**2026-12-01 · "The usual path" uses gray, not orange.** No orange in the UI.

**2026-12-01 · $99 offer in the dark appointment band.** "Now accepting new patients" eyebrow, "$99 New Patient Consultation & Exam" heading, "Self-pay · Call or text · address" line, "Schedule here" button. On every page.

**2026-12-01 · Base the site on Dr. Olsen's own Our Approach page (v5).** Compared against a teal/seafoam design-system version (sans and serif headline variants), a blue-palette version and recolors of v5. Dr. Olsen preferred his original layout, fonts (Source Serif 4 / Lora / Lato) and blues. The brand reads as blue, not green or seafoam.

**2026-12-01 · Not used: the "OC Integrative Health" teal/seafoam design system** (Outfit + Figtree, built from the logo). Superseded by the v5-based system.

**2026-12-01 · Keep "life-changing care" in the Our Approach headline.** Owner's preference, an exception to the no-promises writing rule.

**2026-12-01 · Three contrast shortfalls kept.** Teal eyebrows/header button (4.39:1), fine print (4.44:1) and cyan step numerals (2.4:1) come from the approved page. Flagged in `DESIGN.md` with passing alternatives.

## Content

**2026-12-02 · Shockwave copy edits.** Removed "in Lake Forest, CA" from the intro (already in the headline); "pleasant soreness" became "mild soreness". The hero photo's original filename says laser therapy but shows the shockwave device, so it is named and described as shockwave.

**2026-12-01 · Sitemap.** Home; About (Our Approach, New Patient Experience, Meet Dr. Greg Olsen); Integrative Care (Functional Neurology, Functional Nutrition, Functional Medicine, Chiropractic Care, Pelvic Floor Therapy); Conditions (Cognitive Decline, Thyroid Transformation, Peripheral Neuropathy, Chronic Pain, Concussion, Vertigo & Dizziness); Services (PEMF, Biofeedback/Neurofeedback, Laser, Cranial Facial Release, Spinal Traction, Root Cause Lab Testing, Stress Response Evaluation, Brain Tap, Carotid Ultrasound, Shockwave); Patients' Talk (Online Reviews, Video Testimonials, Written Testimonials); Contact (Schedule an Appointment, Insurance and Payment, Patient Forms). Lives in `src/data/site.ts`.

**2026-12-01 · Not yet placed in the sitemap:** drafted pages for Clinical Thermography, RightEye, CNS Vital Signs, SinusKey and the Healthspan Program. Suggested home: a "Diagnostic Testing" group under Services.

## Technical

**2026-12-02 · SEO and GEO foundation.** Site-wide structured data (practice with hours, Dr. Olsen as `Person`, website) on every page, linked by `@id` to page-level FAQ, breadcrumb, `AboutPage`/`MedicalWebPage` and `MedicalTherapy` markup; generated `sitemap-index.xml`; `robots.txt`; 1200×630 share image; titles and descriptions trimmed to length; 404 page `noindex`. AI crawlers are allowed: being cited in AI answers is a way for patients to find the practice.

**2026-12-02 · Keep the current site's exact URLs.** Menu links changed to match existing addresses: `/pemf/`, `/neurofeedback-biofeedback/`, `/braintap-therapy/`, `/insurance/`, `/privacy/` (instead of new names).

**2026-12-02 · Pulled the current site's images and page list.** 168 images from its sitemaps: 28 real practice photos and diagrams converted to WebP in `public/images/library/`; stock photos, banners and blog images not imported. Most are 600px or smaller, so they're shown small until originals arrive. Inventory: `docs/image-inventory.md`. Page and blog URLs: `docs/current-site-urls.md`. A personal environment allowing `www.askdrolsen.com` was created for this.

**2026-12-02 · Photos as WebP.** Photos from the current site converted to WebP (roughly 40KB instead of 420–450KB).

**2026-12-02 · Private preview links.** `scripts/make-preview.py` packages the built site for a claude.ai preview page until Cloudflare preview deployments are set up. Current preview: https://claude.ai/artifact/GkCH4k2txC4in7wbMRH3gj

**2026-12-01 · Astro static site on Cloudflare Pages, code in GitHub** (`askdrolsen/askdrolsen-website`). Fast, cheap, good for SEO, and every change can get a preview link. Building in code (not a design canvas) so pages can be tested in a real browser at phone and desktop sizes.

**2026-12-01 · Keep existing URLs where they exist.** `trailingSlash: 'always'` matches WordPress (`/our-approach/`, `/chronic-pain/`, `/reviews/`, `/contact-us/`, `/functional-neurology/`, `/concussion-care/`, `/thyroid-transformation/`, `/cognitive-decline/`, `/peripheral-neuropathy/`). Changed URLs get redirects before launch.
