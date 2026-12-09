# askdrolsen.com design system

The rules for the new askdrolsen.com: OC Integrative Health, Dr. Greg Olsen's integrative health and functional neurology practice in Lake Forest, CA.

**This file is the source of truth for the design.** Exact values live in `src/styles/tokens.css`; this file says how to use them. When the design changes, update this file (and `DECISIONS.md`) in the same commit as the code. The "askdrolsen.com Website" design system on claude.ai (https://claude.ai/artifact/TD79yHuGNn3Wh5mQ8WPveo) is an earlier snapshot; where it differs, this file wins.

**Origin:** built from Dr. Olsen's own Our Approach page (v5), the version he liked best, with the $99 offer band added and the orange in "The usual path" changed to gray. The reference page is `src/pages/our-approach/index.astro`.

**The feel:** calm, established, clinical but warm. Serif headlines (a doctor with 30+ years), clean sans text, plenty of white space, crisp blues, flat surfaces with hairlines, and one deep slate band for weight.

---

## 1. Writing guidelines

- **Plain and specific.** Short sentences, everyday words. Explain how care works ("A thorough history — what you feel, what you have tried, and what has been ruled out") rather than promising outcomes.
- **One message everywhere:** one doctor trained in four disciplines (functional medicine, functional neurology, chiropractic, applied kinesiology) who sees the whole picture and coordinates one plan.
- **Names.** "Dr. Olsen" in running copy. "Dr. Greg Olsen, D.C." in headings, captions, attributions, meta titles and the footer.
- **Say who a service is for, early, without shutting anyone out.** The hero hook names the situation broadly (e.g. "Chronic pain or an injury that hasn’t healed on its own?") so every possible patient recognizes themselves; the specific conditions come in the conditions list, with its "Not sure whether your issue is a fit?" line.
- **Say what is different here, early.** On service pages the hero lede says the treatment is one part of a single coordinated plan from one doctor.
- **Price and process up front.** "$99 New Patient Consultation & Exam", stated plainly (the offer band does this on every page; "Self-pay" is not shown, owner's choice). The $99 exam is a comprehensive evaluation and does not include a treatment session; treatment prices are not published, so say sessions are separate and the team walks through costs first.
- **Health claims.** Describe the service and invite a conversation. Avoid "cure", "guaranteed", "#1" and "best". Say "results vary" near expectations, and keep "Individual results vary." next to testimonials (the Reviews section and footer already do). Exception: the Our Approach headline "life-changing care" is the owner's choice and stays (see `DECISIONS.md`).
- **Honesty lines are on-brand.** "Dr. Olsen will tell you honestly if…" and "we will tell you straight" are part of the voice.
- **Case.** Everything in sentence case: headings, buttons, eyebrows, breadcrumbs, form labels, footer headings, "sees" lines. No all-caps anywhere except the logo (modern refresh, 2026-12-09).
- **Page titles (SEO):** `<Service> in Lake Forest, CA | OC Integrative Health`. Meta descriptions: one or two sentences naming the service, "Lake Forest, CA" and Dr. Greg Olsen, D.C.
- **Forms and privacy.** Always show "Not for medical emergencies — call 911. Your information stays private." The "What's been going on?" field may only go live on a HIPAA-compliant form service (signed BAA, no ad or analytics tracking on that page). See `DECISIONS.md`.
- **Practice facts** live in `src/data/site.ts` (phone, address, booking link, hours, menu). Never hard-code them in pages.

## 2. Color

All values are CSS variables in `src/styles/tokens.css`. Use the variable, never the hex.

| Role | Token | Notes |
| --- | --- | --- |
| Body text | `--ink` | Also the h1. |
| Headings, quotes, FAQ questions | `--navy-900` | |
| Secondary paragraphs | `--ink-2` | Section body copy. |
| Ledes, card copy, captions | `--ink-3` | |
| Meta text, labels, "usual path" gray | `--ink-muted` | |
| Primary button | `--blue-700` (hover `--blue-800`) | "Schedule your $99 exam" (hero), "Book online". |
| Links | `--blue-600` | |
| Eyebrows, header Schedule button, active nav | `--teal-600` (hover `--teal-800`) | ⚠ contrast flag, below. |
| "One integrative doctor" accents, initials | `--teal-700` | |
| Accent CTA on dark bands, FAQ plus, focus | `--cyan-500` (hover `--cyan-400`) with `--cyan-ink` text | Never as text on white. |
| Logo-green accents: eyebrow dot, check circles | `--accent-dot` (#38a868) | Decorative only; never text, never under text. |
| Step number discs | `--accent-soft` (#dcf1e4) with `--navy-900` number | |
| Labels, numbers, links on dark | `--cyan-300` | |
| Dark section, footer CTA | `--slate-700` | |
| Offer band, footer columns | `--slate-800` | |
| Text on dark | `--on-dark`, `--on-dark-2`, `--on-dark-muted` | |
| Grounds | `--surface` (white), `--sky-50` (soft blue), `--surface-alt` (light gray) | |
| Hairlines | `--line`, `--line-soft`, `--line-strong` | |
| Form fields | `--field-border`, `--field-bg` | |
| Hero outline button, hero rule | `--outline-warm`, `--rule-warm` | |
| Review stars | `--star` | Decorative; always with a text label. |

Rules: no gradients; no green or orange in the UI (the logo keeps its own colors); one or two dark bands per page at most (plus the footer).

**Section rhythm** (top to bottom): open with soft blue in the first screen (a `bg-sky` hero, or a white hero followed straight away by a `bg-sky` band) → white content → alternate white / `bg-alt` / `bg-sky` → one `bg-slate` feature band → `bg-offer` $99 band → white reviews → contact on `bg-sky` → white FAQ → slate footer.

## 3. Type

Three Google Fonts, loaded once in `src/layouts/Base.astro`.

| Style | Font | Size | Use |
| --- | --- | --- | --- |
| `.h1` | Source Serif 4, 500, −0.015em | `clamp(40px, 5.2vw, 64px)`, lh 1.05 | One per page. |
| `.h2` | Lora 500 | `clamp(28px, 3.2vw, 40px)`, lh 1.2 | Section headings (44px max on dark feature bands). |
| Pull quote | Lora italic 400 | `clamp(28px, 3.8vw, 46px)`, lh 1.3 | Dr. Olsen quotes. |
| Hook line | Lora 400 | `clamp(20px, 1.9vw, 23px)` | One line under a service h1. |
| h3 (cards, steps, values) | Lora 500/600 | 20–23px | |
| Step numbers | Source Serif 4 600 | 19px in a 44px `--accent-soft` disc | |
| FAQ question, review quote | Lora 400 | 19px | |
| Body | Lato 400 | 17px, lh 1.7 | |
| `.lede` | Lato 400 | 18–20px, lh 1.5 | |
| Card / FAQ text | Lato 400 | 16–16.5px | |
| Buttons | Lato 600 | 15–16px | Sentence case. |
| `.btn--cta` | Lato 700, sentence case | 17px | Cyan pill. |
| `.eyebrow` | Lato 700, 0.02em, sentence case | 15px | Above every h2, after an 8px `--accent-dot` dot. |
| Labels, "sees" lines, breadcrumbs, footer headings | Lato 700 (breadcrumbs 600), sentence case | 14–15px | |
| Fine print | Lato 400 | 13.5px | Nothing smaller than 13px anywhere. |

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## 4. Shape, depth and layout

- **Radius:** every button is a pill (`--radius-btn`, 999px); photos `--radius-photo`, cards `--radius-card` and review cards `--radius-review` are 20px; condition rows and FAQ cards `--radius-row` (16px); form inputs `--radius-field` (12px); discs and dots are round. `--radius-none` (0) is no longer used.
- **Depth:** flat with hairlines. Shadows only on review cards and the desktop dropdown (`--shadow-review`), focused inputs (`--shadow-focus`) and the mobile call bar (`--shadow-callbar`).
- **Widths:** content `--content-max` (1120px, class `.wrap`); header and hero 1200px (`.wrap--wide`); FAQ 860px (`.wrap--narrow`); intros `--prose-max` (760px).
- **Sections:** full-width color bands, class `.section` (padding `clamp(56px, 7vw, 96px)`).
- **Two columns:** `.two-col` (`repeat(auto-fit, minmax(min(100%, 380px), 1fr))`) stacks on its own on phones. A long intro beside a list is sticky on desktop (`.sticky-intro`, from 880px).

## 5. Patterns and components

Shared pieces live in `src/components/`; use them rather than rebuilding.

| Pattern | Where | Notes |
| --- | --- | --- |
| Header | `Header.astro` | Sticky, white, 1px `--line` rule, about 84px tall. Logo 52px tall (`--logo-height`), six dropdown menus in 16px text from `site.ts`, phone number in 16px bold (hidden below 1240px), 48px teal Schedule button. Active section in `--teal-600`. Dropdowns open on hover (mouse) and click/tap; Escape closes. |
| Footer | `Footer.astro` | Slate closing CTA ("Care that sees the whole picture.", the Google rating badge, address, big phone, Schedule here), then `--slate-800` columns: logo + address + directions, hours, About, Integrative care, Patients; Instagram and Google profile links under the address; legal row with Privacy Policy, Notice of Privacy Practices, Accessibility and "Individual results vary." |
| Mobile call bar | `CallBar.astro` | See Mobile. |
| Eyebrow + heading | `.eyebrow` + `.h2` | Every section starts this way. |
| Hero (Our Approach) | page | Breadcrumb in `--blue-700`, h1, lede, primary + outline buttons, three stats over a `--rule-warm` line, 300px portrait. |
| Hero (Service) | `ServicePage.astro` | On `bg-sky` (soft blue) so the page opens with color. Breadcrumb "Home · Services · Name", h1, serif hook line, lede, buttons, 3:2 photo at most 420px wide; four quick facts below a `--sky-300` rule. |
| Pull quote band | page | `bg-sky`, centered eyebrow, italic quote, sentence-case attribution. |
| Comparison graphic | Our Approach | Two stacked cards, three steps in a row joined by a line. "The usual path": white card, `--line-strong` discs, dashed line, circular-arrow icon, all gray. "With one integrative doctor": `--sky-50` card, `--sky-300` border, solid `--teal-700` discs, line and check. |
| Specialty grid / conditions grid | page / template | `bg-slate`, cells separated by 2px `--on-dark-divider` gaps. Specialty cells: Lora number and "sees" line in `--cyan-300`. Condition rows: see the service template. |
| Value list | page / template | Lora 600 titles with `--line` rules between rows, beside a sticky intro. |
| Steps | `Steps.astro` | numbers in pale-green discs, Lora titles, three columns that stack. Optional intro line. |
| Expectation note | template | White card with `--shadow-review`, `--radius-card`, lifted 64px over the bottom of the photo above it (40px on phones). Small info icon in a `--sky-50` circle, title in Lora 20px `--navy-900`, sentence case. No border, no tinted fill. |
| $99 offer band | `OfferBand.astro` | `bg-offer`, eyebrow "Now accepting new patients", h2 "$99 New Patient Consultation & Exam", cyan pill "Schedule here" with "or call or text" and a large serif cyan phone number under it (the address lives in the footer). On every page. Optional `quote` prop: one short review under the offer text (upright Lora, cyan rule, `--star-on-dark` stars). Service pages set it with `offerQuote`. |
| Reviews | `Reviews.astro` | White cards, `--shadow-review`, five stars with an accessible label, Lora quote, initials disc, name and source; "Read more patient reviews →" and "Reviews are from real patients. Individual results vary." Real reviews only, taken from `src/data/reviews/` (first name + last initial; cuts marked with "…"). Show three per page where possible, picked to match the page's topic. Phones (≤700px): a swipe carousel, one card at a time (86% wide, next card peeks in), with dots below. |
| Rating badge | `RatingBadge.astro` | Five `--star` stars, bold "5.0" and an underlined "129 Google reviews" link to the Google profile, under the hero buttons on every service page and Our Approach. Value and count live in `site.googleRating` (use what Google shows; update the count now and then). On the page only, never as review markup. |
| Related services | template | White cards on `bg-alt` with Lora title, one line, "Learn more →". |
| FAQ | `Faq.astro` | Native `<details>` as separate white cards (`--line` border, `--radius-row`, 12px apart), all closed to start, Lora question, light cyan plus that turns into ×. Each item has plain text `a` (used for Google's FAQ markup) and optional `html` with links. |
| Post card | `PostCard.astro` | White card, 16:9 image, sentence-case `--teal-700` category, Lora title, three-line description, date. Used on `/blog/` and for related articles. |
| Article text | `.prose` (global.css) | 18px Lato at 1.75 (17px on phones), Lora h2/h3, teal list markers, rounded images, 16:9 responsive `.video` embeds. |
| Contact | `ContactSection.astro` | `bg-sky`, text left, white form right (rounded panel, 12px-radius inputs, sentence-case labels): Name, Phone, Email, "What's been going on?", cyan submit, emergency/privacy line. Not connected yet. |

**Page templates**
- **Service / Therapy:** `src/layouts/ServicePage.astro`, content in `src/data/services/<slug>.ts` (shape in `types.ts`). Order: hero (with Google rating badge) → what it is → reviews → steps → conditions → benefits → $99 band (with one short review) → related → FAQ → contact. Options: `kind: 'test'` for a diagnostic test (structured data becomes `DiagnosticProcedure` instead of `MedicalTherapy`); conditions as one list (`items`) or titled lists side by side (`groups`, e.g. risk factors and symptoms); steps fit up to four in a row on desktop. Optional `conditions.disclaimer`: a small muted line under the conditions note (e.g. "Screening information only; not a diagnosis."). Optional `steps.figure` (an illustration under the steps with a caption, e.g. a sample report) and `about.imageCaption` (a short caption right under the "What it is" image, e.g. explaining a scan). Test pages (`kind: 'test'`) put the reader's reason to care right after the reviews: `lead: 'benefits'` (default; e.g. Carotid's 5 reasons) or `lead: 'conditions'` (e.g. Stress Response Evaluation's "Who it can help"), then "How it works" on the alt background, then the other section. The sections are `ServiceBenefits.astro` and `ServiceConditions.astro`. The conditions list is rounded rows (faint white border and fill, `--radius-row`) with a white check in an `--accent-dot` circle, so any number of items looks finished. The hero photo has a quiet `--sky-200` circle behind its top-right corner (echoing the logo's round emblem); the hero clips it so it never causes sideways scroll. Optional `about.video` (YouTube id + title): a click-to-play panel in the "What it is" side column (the video's thumbnail if `thumbnail` is set, else slate with "Watch: …"; cyan play button); nothing loads from YouTube until it is clicked, and the player uses youtube-nocookie.com. The play control is a `<button>` (a link with target=_blank gets opened in a new tab by some hosts before the script runs); a `<noscript>` link covers browsers without JS. `steps.figure.maxWidth` keeps a small photo at a sharp size. "How it works" ends with a one-line booking prompt: the "Schedule your $99 exam" button and "or call or text (phone)" (the decision point between the hero and the $99 band); centered when it follows a `steps.figure`; shown below 1100px only (on desktop the pinned header's Schedule button covers it).
- **Home:** `src/pages/index.astro`, content in `src/data/home.ts`. The home page's signature is Dr. Olsen's **Circle of Health** (his own diagram of six connected systems: nervous system, hormones, immune & inflammation, emotions & stress, structure, gut & toxic load). Order: `bg-sky` hero (h1 statement, broad lede, buttons, rating badge) beside the circle: a 4px conic-gradient ring in the diagram's colours (blue → indigo → plum → teal; per-system colours live in `home.ts` and are used only for dots and the ring, never text), Dr. Olsen muscle-testing a patient in the centre, and six white pill links on the ring → **Circle of Health explorer** (white; system tabs on the left, the open system on the right: serif summary, "Often shows up as", "How Dr. Olsen looks at it", related-care pills; tabs are a real ARIA tablist with arrow keys; without JS every system shows) → reviews (`bg-sky`, three "whole picture" reviews) → "Your doctor" (portrait + training, link to Our Approach) → conditions (`bg-slate`, the six condition pages as large serif links) → $99 band (with a short review) → contact. The page's one motion moment: on load the ring turns into place and the six systems appear in order (off with reduced motion). Ring links open the matching system in the explorer.
- **Blog post:** `src/layouts/BlogPost.astro`, content in `src/content/blog/<slug>.md` (URL `/<slug>/`, same as WordPress). Order: `bg-sky` header (breadcrumb, first category as eyebrow, title in Source Serif 4, byline with date) → featured image (skipped on video posts) → article text in a 760px column → about-the-author card → education disclaimer → $99 band → three related articles. Byline: "Dr. Greg Olsen, D.C." on every post (he writes or reviews them).
- **Blog index:** `/blog/`, 12 posts per page, newest first, `bg-sky` header, card grid, Newer/Older buttons.
- **Still to design:** Home, Condition, Integrative Care discipline, About pages, Patients' Talk, Contact/utility.

## 6. Imagery and icons

- Real photos of Dr. Olsen, the team and the office only. No stock "patients"; no patient photos without written permission.
- **Photo library:** practice photos pulled from the current site live in `public/images/library/`, listed with size, sharp display width and alt text in `docs/image-inventory.md`. Check that list before using a photo, and add new photos to it.
- Save photos as **WebP** in `public/images/`, at about 2× the largest display size. Never display a photo wider than its file allows: the 600px photos from the current site are capped at 420px wide (prefer the sharper Google Business Profile photos, see `docs/image-inventory.md`); service photos are cropped to 3:2, so set `position` (e.g. `'50% 0%'`) on an image whose subject would be cut off, or `ratio` (e.g. `'4 / 5'`) to show a photo uncropped (hero or "What it is" column). A portrait hero photo is never cropped: 360px wide on desktop, 280px and centered below 952px; diagrams or illustrations (no box around them) get their light background tinted to the section color (e.g. `--sky-50` in a hero) and are saved as lossless WebP so the colors match exactly, so they float on the page; prefer photos where the treatment is clearly happening and Dr. Olsen is engaged with the patient (posed shots beside equipment read as odd); always set `width` and `height`; `loading="lazy"` below the first screen, `fetchpriority="high"` on the hero image.
- The portrait (`dr-olsen-portrait.webp`) is only 300px wide: never show it wider. A larger original is needed.
- Logos: `ocih-logo.png` (light grounds), `ocih-logo-reversed.png` (dark grounds). Never redraw, recolor or crop; keep clear space equal to the "O".
- Icons: simple inline SVG strokes on a 24px grid, 2–2.6px, round caps, `currentColor` (check, circular arrow, phone, calendar, menu, close, chevron). Stars filled. No emoji, no icon fonts.

## 7. SEO and AI search (GEO)

Built into `Base.astro`, `src/data/site.ts` and `src/data/schema.ts`; every page gets it automatically.

- **One `<h1>` per page**, headings in order (h2 → h3), descriptive alt text on every image.
- **Title** about 50–60 characters, pattern `<Topic> in Lake Forest, CA | OC Integrative Health`. **Meta description** about 140–160 characters: what it is, Lake Forest, CA, Dr. Greg Olsen, D.C., one concrete detail.
- **Canonical URL** on every page; trailing slash; existing WordPress URLs kept (see `docs/current-site-urls.md`).
- **Share image:** `public/images/og-default.jpg` (1200 × 630) unless a page passes its own `ogImage`.
- **Structured data (JSON-LD):** every page carries the practice (`MedicalBusiness` + `Chiropractor`, with address, hours, specialties), Dr. Olsen (`Person`, D.C., Los Angeles College of Chiropractic) and the `WebSite`, plus a `WebPage` of the right type (`AboutPage`, `MedicalWebPage`…). Pages add `FAQPage`, `BreadcrumbList` and, for services, `MedicalTherapy`, all linked by `@id`. Do not mark up reviews as star ratings on our own site (Google ignores self-serving review markup).
- **Sitemap and robots:** `sitemap-index.xml` is generated on build (the 404 page excluded); `public/robots.txt` allows all crawlers, including AI assistants.
- **Writing for AI answers (GEO):** answer the obvious questions plainly near the top and in the FAQ; use specific, quotable facts (session length, number of visits, since 1994); name Dr. Greg Olsen, D.C. and his training; keep the practice name, address and phone identical everywhere (site, Google Business Profile, directories).
- **Practice profiles:** the Google Business Profile and Instagram are in `site.sameAs` (structured data) and linked in the footer. Add others there.
- **Blog posts** carry `BlogPosting` markup with the author (Dr. Olsen or the practice), dates and image; long titles drop the "| OC Integrative Health" suffix.
- **Redirects:** old URLs that change go in `public/_redirects` (Cloudflare Pages) and `docs/current-site-urls.md` in the same commit.

## 8. Mobile

Most visitors, and most ad clicks, are on phones. Design for a 390px screen first.

- **Test widths:** 360, 390, 430, 768, 1280 and 1440px. No sideways scrolling at any width.
- **Header below 1100px:** logo (38px tall), tap-to-call icon, menu button. The menu opens a full-screen panel with each section as an expandable group plus "Book online" and "Call or text" buttons. Between 1100 and 1239px the desktop header hides the phone number.
- **Sticky call bar below 1100px:** fixed to the bottom, white with `--shadow-callbar`, "Call or text" (outline) and "Book online" (blue), 50px tall, respects the iPhone safe area, hidden while the menu is open. The footer leaves room for it.
- **Tap targets:** at least 44 × 44px (`--tap-min`).
- **Type on phones:** h1 40px, h2 28px, body 17px, form inputs 16px (prevents iPhone zoom), nothing under 13px.
- **Layout on phones:** one column; hero buttons full width; service quick facts in a 2 × 2 grid; the comparison graphic keeps three steps in a row down to 360px.
- **Hover:** nothing important is hover-only.
- **Speed:** WebP images with set dimensions, lazy loading below the fold, fonts with `display=swap`, no heavy scripts. Target good mobile Core Web Vitals (LCP under 2.5s).

## 9. Accessibility

- Text contrast at least 4.5:1 (3:1 at 24px+). Three inherited pairs fall short and are kept by choice, flagged here: `--teal-600` eyebrow text and white on the `--teal-600` header button (4.39:1), `--fine` (4.44:1, avoid for new text; use `--ink-muted`), and nothing else (step numbers are now `--navy-900` on pale green). Fixes if needed: `--teal-700`, `--ink-muted`, `--blue-600`.
- Real `<a href>`, `<button>`, `<label>` and `<details>`. Icon-only buttons get `aria-label`; decorative SVGs `aria-hidden="true"`; star rows `role="img"` with "Rated 5 out of 5 stars".
- Visible focus ring (`:focus-visible`, 3px `--cyan-500`); a "Skip to content" link; the menu closes on Escape.
- One h1 per page; headings in order.

## 10. Checklist for a new page

1. Uses `Base.astro` (or a template built on it) with a page title and meta description.
2. Starts each section with an eyebrow + h2; follows the section rhythm.
3. Includes the `$99` offer band and a way to call or book.
4. Uses tokens and shared components, no new colors or fonts.
5. Facts from `site.ts`; links to unbuilt pages are fine (they 404 until built).
6. Title and description lengths right; structured data where it applies (FAQ, MedicalTherapy, breadcrumb); photos from the library with alt text.
7. Checked with screenshots at 360px, 390px and 1440px; no sideways scroll.
8. `DESIGN.md` and `DECISIONS.md` updated in the same commit if anything about the design changed.
