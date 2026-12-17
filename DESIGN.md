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
- **Bold for skimmers, sparingly: bold what the section or paragraph is about.** Mark the phrase that carries the point with `**…**` in "What it is" paragraphs and a checklist intro (rendered by `src/lib/rich.ts`, which escapes everything else). In an empathy section that is the feeling, not the fact ("They can leave you frustrated, embarrassed or brushed off"); elsewhere it is usually the benefit, the cause or what is different here. At most one or two per paragraph, never whole paragraphs; none in headings, hero hooks, checklists, steps or review quotes. Used on every service and Integrative Care page; not on Home or Our Approach.
- **The Circle of Health is the common thread, used lightly.** It is the practice's model of the six areas (nervous system, hormonal signaling, immune and inflammation, emotions, structural patterns, gut health and toxic load). Use it where the whole-body point is the message: Functional Medicine, and one "What keeps it going" section on each Conditions page, ordered by what matters most for that condition. Don't add it to every service page or repeat it within a page; one appearance per page, with the graphic, is enough. **Never count the areas in copy** (no "six areas", "all six", "6 areas"): say Dr. Olsen looks at your whole body or sees you as a whole person, and name the areas only where listing them helps (owner, Dec 14: "six areas is overwhelming"). Don't say the areas are "checked at every exam" (not accurate).
- **Hero hooks: same shape, fresh words.** Every hook is a question naming the reader's situation, then the answer; keep that shape, but don't reuse a page's signature phrase on another page ("told your tests are normal" belongs to Functional Neurology, Functional Medicine and Root Cause Lab Testing; "keeps coming back" to Chiropractic). Check a new hook against the others before publishing.
- **Story order: struggle, then solution, then why us.** Open by naming what the reader is living with and how it feels (empathy first), then introduce the treatment or approach as the answer, then show why Dr. Olsen is the one to help. Pelvic Floor Therapy is the model; build Conditions pages this way.
- **Lead with case types, not demographics.** The practice focuses on complex cases: problems other care hasn't fixed, long-standing or returning symptoms, surgery recommended or already done. Name those situations rather than groups like athletes, pregnancy or kids.
- **Say what is different here, early.** On service pages the hero lede says the treatment is one part of a single coordinated plan from one doctor.
- **Price and process up front.** "$99 New Patient Consultation & Exam", stated plainly (the offer band does this on every page; "Self-pay" is not shown, owner's choice). The $99 exam is a comprehensive evaluation and does not include a treatment session; treatment prices are not published, so say sessions are separate and the team walks through costs first.
- **Health claims.** Describe the service and invite a conversation. Avoid "cure", "guaranteed", "#1" and "best". Qualify expectations so they never sound universal ("many patients…", or "results vary" when the wording alone doesn't), and keep "Individual results vary." next to testimonials (the Reviews section and footer already do). Exceptions, both the owner's choice (see `DECISIONS.md`): the Our Approach headline "life-changing care", and "Dr. Olsen is one of the best in his field" on Chiropractic Care, which the reviews below it back.
- **Honesty lines are on-brand.** "Dr. Olsen will tell you honestly if…" and "we will tell you straight" are part of the voice.
- **Case.** Headings, buttons and body text in sentence case. Eyebrows, form labels, "sees" lines and the cyan CTA buttons are uppercase **via CSS**; write them in sentence case in the markup.
- **Page titles (SEO):** `<Service> in Lake Forest, CA | OC Integrative Health`. Meta descriptions: one or two sentences naming the service, "Lake Forest, CA" and Dr. Greg Olsen, D.C.
- **Text us (phones and tablets only).** `TextUs.astro` (an outline button) sits under "Prefer to talk?" in the contact section and on the ad landing page; hidden from 1100px, where texting from a browser isn't reliable. Nothing passes through the website: the visitor's own text lands in Adit's inbox.
- **Forms and privacy.** Always show "Not for medical emergencies — call 911. Your information stays private." The call-back form is the practice's Adit web form (`AditForm.astro`, embed without Adit's Google Maps script) with a consent line for calls and texts about scheduling. Until Adit confirms in writing that its BAA covers web form submissions, there is no symptoms field and the section asks people to keep medical details for the phone call. No ad or analytics tracking on pages with the form. See `DECISIONS.md`.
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
| Eyebrows, header Schedule button, active nav | `--teal-600` (hover `--teal-800`) | |
| "One integrative doctor" accents, initials | `--teal-700` | |
| Accent CTA on dark bands, step numerals, FAQ plus, focus | `--cyan-500` (hover `--cyan-400`) with `--cyan-ink` text | Never as text on white. |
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
| Step numerals | Lora 400 | 44px, `--cyan-500` | |
| FAQ question, review quote | Lora 400 | 19px | |
| Body | Lato 400 | 17px, lh 1.7 | |
| `.lede` | Lato 400 | 18–20px, lh 1.5 | |
| Card / FAQ text | Lato 400 | 16–16.5px | |
| Buttons | Lato 600 | 15–16px | Sentence case. |
| `.btn--cta` | Lato 900, 0.09em, uppercase | 15px | Cyan pill. |
| `.eyebrow` | Lato 700, 0.24em, uppercase | 13px | Above every h2. |
| Labels, "sees" lines | Lato 700, 0.12em, uppercase | 13px | |
| Fine print | Lato 400 | 13.5px | Nothing smaller than 13px anywhere. |

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## 4. Shape, depth and layout

- **Radius:** every button is a pill (`--radius-btn`, 999px), including the cyan CTA buttons; photos `--radius-photo` (10px); cards `--radius-card` (12px); review cards `--radius-review` (14px); the form panel and inputs are deliberately **square**; discs and dots are round.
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
| Hero (Our Approach) | page | Breadcrumb in `--blue-700` uppercase, h1, lede, primary + outline buttons, three stats over a `--rule-warm` line, 300px portrait. |
| Hero (Service) | `ServicePage.astro` | On `bg-sky` (soft blue) so the page opens with color. Breadcrumb "Home · Services · Name", h1, serif hook line, lede, buttons, 3:2 photo at most 420px wide; four quick facts below a `--sky-300` rule. |
| Pull quote band | page | `bg-sky`, centered eyebrow, italic quote, uppercase attribution. |
| Comparison graphic | Our Approach | Two stacked cards, three steps in a row joined by a line. "The usual path": white card, `--line-strong` discs, dashed line, circular-arrow icon, all gray. "With one integrative doctor": `--sky-50` card, `--sky-300` border, solid `--teal-700` discs, line and check. |
| Specialty grid / conditions grid | page / template | `bg-slate`, cells separated by 2px `--on-dark-divider` gaps. Specialty cells: Lora number and uppercase "sees" line in `--cyan-300`. Condition cells: `--cyan-300` check + white text. |
| Value list | page / template | Lora 600 titles with `--line` rules between rows, beside a sticky intro. |
| Steps | `Steps.astro` | `bg-alt`, big cyan numerals, Lora titles, three columns that stack. Optional intro line. |
| Expectation note | template | White card with `--shadow-review`, 12px radius, lifted 64px over the bottom of the photo above it (40px on phones). Small info icon in a `--sky-50` circle, title in Lora 20px `--navy-900`, sentence case. No border, no tinted fill. |
| $99 offer band | `OfferBand.astro` | `bg-offer`, eyebrow "Now accepting new patients", h2 "$99 New Patient Consultation & Exam", square cyan "Schedule here" with "or call or text" and a large serif cyan phone number under it (the address lives in the footer). On every page. Optional `quote` prop: one short review under the offer text (italic Lora, cyan rule, `--star-on-dark` stars). Service pages set it with `offerQuote`. |
| Reviews | `Reviews.astro` | White cards, `--shadow-review`, five stars with an accessible label, Lora quote, initials disc, name and source; "Read more patient reviews →" and "Reviews are from real patients. Individual results vary." Real reviews only, taken from `src/data/reviews/` (first name + last initial; cuts marked with "…"). Show three per page where possible, picked to match the page's topic. Phones (≤700px): a swipe carousel, one card at a time (86% wide, next card peeks in), with dots below. More than three reviews: a carousel; on desktop three cards with the next one peeking in, arrows top right and dots below (cards in view lit); on phones one card, swipe, dots. |
| Rating badge | `RatingBadge.astro` | Five `--star` stars, bold "5.0" and an underlined "129 Google reviews" link to the Google profile, under the hero buttons on every service page and Our Approach. Value and count live in `site.googleRating` (use what Google shows; update the count now and then). On the page only, never as review markup. |
| Related services | template | White cards on `bg-alt` with Lora title, one line, "Learn more →". |
| FAQ | `Faq.astro` | Native `<details>`, all closed to start, Lora question, light cyan plus that turns into ×. Each item has plain text `a` (used for Google's FAQ markup) and optional `html` with links. |
| Post card | `PostCard.astro` | White card, 16:9 image, uppercase `--teal-700` category, Lora title, three-line description, date. Used on `/blog/` and for related articles. |
| Article text | `.prose` (global.css) | 18px Lato at 1.75 (17px on phones), Lora h2/h3, teal list markers, rounded images, 16:9 responsive `.video` embeds. |
| Contact | `ContactSection.astro` | `bg-sky`, text left (with a note to keep medical details for the call), square white card right holding the Adit web form (`AditForm.astro`: First name, Last name, Email, Phone, Comments; labels and fields in the site's form style, cyan submit), consent line, emergency/privacy line. Adit shows the form only on the website address saved in Adit. |

**Page templates**
- **Our Approach** (`src/pages/our-approach/index.astro`): the home of the Circle of Health (the method). Hero, quote band, "Most care treats the symptom" with the circle graphic and the six areas (`CircleFactors` with `toolsLabel="Often part of:"`, each area linking to its Conditions pages), what this means for you, what your care looks like, reviews carousel, $99 band, FAQ, contact.
- **Integrative Health** (`src/pages/integrative-health/index.astro`): the hub of the Integrative Care menu (what integrative care is, four specialties one doctor, each linked; why one doctor). Keep it distinct from Our Approach (no six-areas section) and from Functional Medicine (its FAQ says how they differ).
- **Meet Dr. Greg Olsen** (`src/pages/dr-greg-olsen/index.astro`): portrait hero (portrait first and small below desktop), "A note from Dr. Olsen" as a centred letter (no box), "His work" on alt (bio beside a treating photo, then six "what makes his care different" cards with links to the service and condition pages), reviews on sky (a carousel of reviews about Dr. Olsen himself), then "Training and certifications" on the alt background: eight highlights as small white cards (`highlight: true` in `credentials.ts`), with everything else (all four groups, education, honors, memberships, continuing education) behind a "See full list" toggle, $99 band, FAQ, contact. Credentials come from `src/data/credentials.ts` (also the Person structured data); name a credential the way it is written there, and say "certified" only for a certification.
- **Service / Therapy:** `src/layouts/ServicePage.astro`, content in `src/data/services/<slug>.ts` (shape in `types.ts`). Order: hero (with Google rating badge) → what it is → reviews → benefits → conditions → steps ("How it works", alt background, right before the $99 band) → $99 band (with one short review) → related → FAQ → contact. Options: `kind: 'test'` for a diagnostic test (structured data becomes `DiagnosticProcedure` instead of `MedicalTherapy`); conditions as one list (`items`) or titled lists side by side (`groups`, e.g. risk factors and symptoms); steps fit up to four in a row on desktop. Optional `conditions.disclaimer`: a small muted line under the conditions note (e.g. "Screening information only; not a diagnosis."). `benefits` is optional (Root Cause Lab Testing has none: its hero and "What is" already carry the benefit). Optional `testMenu` (`TestMenu.astro`, `bg-sky`, right after the benefits, or after the reviews when there are none; then it goes white with sky-tinted cards so it doesn't repeat the reviews' sky): a grid of test areas, each a white card with a title and one line; phones show six with "Show all". The "What it is" side column (photo, video, note or diagram) always sits centred in its column and level with the middle of the copy on desktop, never stuck to the top or the left edge. Optional `steps.figure` (an illustration under the steps with a caption, e.g. a sample report) and `about.imageCaption` (a short caption right under the "What it is" image, e.g. explaining a scan). Every service page, treatment or test, puts the reader's reason to care right after the reviews: `lead: 'benefits'` (default; e.g. Carotid's 5 reasons) or `lead: 'conditions'` (conditions first; no page uses it now), then the other section, then "How it works" on the alt background. The sections are `ServiceBenefits.astro` and `ServiceConditions.astro`. The conditions list is rows with a thin divider under each item (no filled tiles), so any number of items looks finished. Optional `signs` (`SignsChecklist.astro`): a "Does this sound familiar?" checklist right after the hero (alt background, check-circle rows, a closing note with the $99 button), so readers recognize themselves before any explanation. Keep it to six items at most (long on phones otherwise). Optional `signs.intro`: a short paragraph under the heading (Pelvic Floor). `signsAfterAbout: true` moves it below "What it is"; all four Integrative Care pages use it, so the explanation of what makes Dr. Olsen's approach different follows the hero directly. Optional `about.compare` (`PlainCompare.astro`): an "in plain words" side-by-side under "What it is" (what a standard exam asks vs. what this approach asks) with an optional one-line analogy. Functional Neurology uses both; condition pages can too. Reviews: more than three become a carousel (three at a time with arrows beside the heading on desktop; swipe with dots on phones). Optional `reviewsTitle` replaces the reviews heading for one page (Chiropractic: "Patients who'd tried everything else first."). **Conditions pages** use the same template with `section: 'Conditions'` and `kind: 'condition'` (structured data becomes `MedicalCondition`, listing the treatments it links to as `possibleTreatment`); they open with an empathy checklist (`signs` with `intro`, no eyebrow) under a heading written for that condition's own feeling (never a repeated formula like "You don't have to…"), then "How we help", a "What keeps it going" section right after the reviews (`circle`, `CircleFactors.astro`): the condition's contributing factors by the six areas of the Circle of Health, with the circle graphic, the most relevant area first (it can break into parts) and each area's tools linking to their pages; phones show the first two areas, the rest behind "Show all". Keep each area to one short sentence (about 20 words at most) plus its tools: the six rows are a scan, not an essay; fuller explanation belongs in "How we help" or the FAQ. Conditions pages have no related cards (`related` is optional): the circle section is where they link to each treatment, and those links also feed the page's `possibleTreatment` markup. They skip the side-by-side comparison and keep "How we help" to two short paragraphs (the whole-body idea, then why Dr. Olsen), since the circle section does the explaining. Their benefits section (the payoff, e.g. "Get back to living, not managing pain") and the $99 band come right after the six areas, followed by "How it works" and then the conditions list, so the offer isn't buried low on the page and the dark $99 band never sits on the dark conditions section. Chronic Pain is the model. Optional `section` sets the breadcrumb's menu section (default "Services"; Integrative Care pages use the same template with `section: 'Integrative Care'`). Optional `hero.feature` (a standout review): shown in the hero instead of the photo, as a white card with a blue top edge, label, stars, the quote, name and "Individual results vary."; the photo then goes to `about.image` (Spinal Traction does this). Optional `about.video` (YouTube id + title, or `src` for a self-hosted MP4 in `public/videos/` with captions burned in; it plays in place on click; `thumbnail.playY` moves the play button off the thumbnail text): a click-to-play panel in the "What it is" side column (the video's thumbnail if `thumbnail` is set, else slate with "Watch: …"; cyan play button); nothing loads from YouTube until it is clicked, and the player uses youtube-nocookie.com. The play control is a `<button>` (a link with target=_blank gets opened in a new tab by some hosts before the script runs); a `<noscript>` link covers browsers without JS. "How it works" steps are one short line each (about 10–15 words): keep the reassuring practical facts (session length, fully clothed, no needles, turnaround, the $99 first visit) and move fuller explanation to "What it is" or the FAQ. No intro line. `steps.figure.maxWidth` keeps a small photo at a sharp size. `steps.figure.phoneOnly` shows the figure on phones only (Neurofeedback: a photo looked awkward under four steps on desktop). "How it works" sits right above the $99 band, so it has no booking prompt of its own (the `Steps` `cta` option stays available for other pages).
- **Home:** `src/pages/index.astro`, copy in `src/data/home.ts` (drafted with landing-page-copy). Benefit first, features as support. Order (refreshed Dec 14): hero → reviews (`bg-sky`, a carousel of six "whole picture" reviews) → conditions (`bg-slate`, the six condition pages as large serif links, each with a one-line description; moved up because most people look for their problem) → Circle of Health (white, the diagram beside the Our Approach heading; on phones the heading, then the diagram, then the text and link, one line about treating the whole person (owner: the whole body matters more than the number six), link to Our Approach) → "Your doctor" (`bg-alt`, Dr. Olsen's office portrait at most 380px wide (280px on phones), training and the Amen Clinics certification, three reasons about healing with green check circles, links to Meet Dr. Olsen and New Patient Experience) → "How it works" (`Steps`, white, the same three steps as New Patient Experience) → $99 band (with a short review) → contact. **Hero:** the waiting-room panorama full-bleed under a navy shade (left to right on desktop so the room shows on the right; top to bottom on phones), white text: a line of what the reader has already tried, struck through in the logo green ("Another specialist. Another round of tests. “Everything looks normal.”"), then the h1 "Still not feeling better? Let’s find out why.", lede, cyan "Schedule your $99 exam", a white-outline call button and the rating badge (on-dark). The page's one motion moment: the three lines are struck through one after another on load (static with reduced motion).
- **New Patient Experience:** `src/pages/new-patient-experience/index.astro`. Hero with the desk consultation photo (3:2, 420px max, since the file is 600px) beside the text, then Steps, a two-column "Paying for care" section (text left, list right), reviews carousel, $99 band, FAQ, contact.
- **Insurance and Payment:** `src/pages/insurance/index.astro`. Sky hero with an "At a glance" white card instead of a photo, a three-column "Ways to pay" list, a short alt band, $99 band, FAQ, contact.
- **Schedule an Appointment:** `src/pages/contact-us/index.astro`. Sky hero with a white "what happens next" steps card, a "Visit us" section (entrance photo beside address, directions, hours table, phone), then the shared contact section. No map embed.
- **Ad landing pages** (`src/pages/lp/<topic>/`, noindex, out of the sitemap, not linked from the site): one page per ad campaign, clinical modern style, slim header and footer (Base `landing`). The first phone screen holds the essentials: what it's for in the searcher's words (the h1 carries the search words), the $99 offer, Call and Book online buttons, a gentle text or call-back line, the rating and Dr. Olsen. Call leads on phones; texting and the Adit form sit lower. Emotion follows `docs/landing-pages/emotion-research.md`: name the situation in everyday words, normalise it, validate before explaining, answer the barriers (privacy, what happens, time, cost), future-pace the visit, never the result; no fear, shame or urgency. Reviews are about the experience. Checklists: `docs/landing-pages/research.md`. Pelvic floor (`/lp/pelvic-floor/`) is the model; `/lp/new-patient/` is the general $99 page. `TextUs` takes `href` and `label` for a page's own starter message (`site.smsGazelleHref`).
- **Patient Forms:** `src/pages/patient-forms/index.astro`. Short sky hero, a list of downloadable PDFs (title, one line, Download PDF button), contact section. PDFs live in `public/forms/`.
- **Patients' Talk:** Online Reviews (`src/pages/reviews/`): a rounded search box with quick topic pills above review cards in CSS columns (small source label, matches highlighted), 18 at a time with Show more; few matches are followed by the pinned reviews under "More from our patients". Video Testimonials: click-to-play 16:9 panels with the patient's thumbnail, two per row on desktop, name and topic below. Written Testimonials: a single prose column of serif quotes with the name in small caps. All three: short sky hero, "Individual results vary.", $99 band, contact.
- **Legal pages:** `src/layouts/LegalPage.astro`: short sky header (breadcrumb, title, lede, last-updated line), one prose column (`--prose-max`), a sky contact box at the top, no offer band or contact form.
- **Blog post:** `src/layouts/BlogPost.astro`, content in `src/content/blog/<slug>.md` (URL `/<slug>/`, same as WordPress). Order: `bg-sky` header (breadcrumb, first category as eyebrow, title in Source Serif 4, byline with date) → featured image (skipped on video posts) → article text in a 760px column → about-the-author card → education disclaimer → $99 band → three related articles. Byline: "Dr. Greg Olsen, D.C." on every post (he writes or reviews them).
- **Blog index:** `/blog/`, 12 posts per page, newest first, `bg-sky` header, card grid, Newer/Older buttons.

## 6. Imagery and icons

- **Sensitive topics** (pelvic floor, bladder or bowel, sexual health): no photos of identifiable patients, so no one appears to have the condition. Use the equipment, the room or no photo.
- Real photos of Dr. Olsen, the team and the office only. No stock "patients"; no patient photos without written permission.
- **Blog featured images:** 16:9, at least 1200 × 675 where the source allows. No AI-made pictures. Posts about a treatment Dr. Olsen offers use real practice photos; general health-tip posts may use licensed stock photos (Unsplash, which needs no credit) of food, places or activity, never shown as a patient of the practice. Log every source and licence in `docs/image-inventory.md`.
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
- **Medically reviewed line:** every service, Integrative Care and Conditions page ends its FAQ with "Medically reviewed by Dr. Greg Olsen, D.C. · Last reviewed <date>" (link to his page), and the same goes into the page's markup (`reviewedBy`, `lastReviewed`). The date is per page (`reviewed`, ISO) with a site-wide default in `ServicePage.astro`. It must be true: Dr. Olsen reads and approves a page before its date is set or changed.
- **Writing for AI answers (GEO):** answer the obvious questions plainly near the top and in the FAQ; use specific, quotable facts (session length, number of visits, since 1994); name Dr. Greg Olsen, D.C. and his training; keep the practice name, address and phone identical everywhere (site, Google Business Profile, directories).
- **Practice profiles:** the Google Business Profile and Instagram are in `site.sameAs` (structured data) and linked in the footer. Add others there.
- **Blog posts** carry `BlogPosting` markup with the author (Dr. Olsen or the practice), dates and image; long titles drop the "| OC Integrative Health" suffix.
- **Internal linking: hubs and spokes.** Pages link as topic clusters so search engines and AI assistants can tell what the practice is an authority on and which page answers what. Several hubs are fine as long as no two cover the same topic (no separate "Dizziness" and "Vertigo" pages).
  - **Layer 1 hubs: Conditions** (how most people search: "I have this problem"). Each links down to the services that treat it, its related blog posts and podcasts, and reviews that mention it.
  - **Layer 2 hubs: Integrative Care** (the approach and why Dr. Olsen). Each links to the conditions it is used for and the services within it.
  - **Spokes: Services and blog posts.** Every page has one main hub, even if it links to others. Services link back up to the conditions they treat; every blog post links up to its hub and one service.
  - **Working map** (confirm per page as each condition page is built): Chronic Pain → Chiropractic, Spinal Traction, Laser, Shockwave, PEMF. Vertigo & Dizziness → Functional Neurology, Brain-Based Therapy. Concussion → Functional Neurology, Brain-Based Therapy, Neurofeedback, Cranial Facial Release. Peripheral Neuropathy → Laser, PEMF, Functional Neurology, Functional Nutrition. Thyroid Transformation → Functional Medicine, Root Cause Lab Testing, Functional Nutrition, plus Functional Neurology and Cranial Facial Release (the brain–thyroid signal). Cognitive Decline → Functional Neurology, Brain-Based Therapy, Neurofeedback, Functional Medicine.
  - **Rules:** links both ways between layers (up to the hub, down to the detail), sideways only when it helps the reader; any page within two or three clicks of Home; link text that reads naturally ("how we treat vertigo"), never keyword-stuffed; no link that doesn't help the person.
  - **Blog posts:** a `topic` in each post's front matter picks the "Related care" box at the end of the post ("How Dr. Olsen can help": the hub page plus one service, each with one line, then the $99 exam and phone). Topics and their pages live in `src/data/relatedCare.ts` (pain, back, neuropathy, vertigo, concussion, brain, nervous, thyroid, gut, fatigue, stress, cfr, pelvic, heart, general); a post without one gets `general` (Our Approach + Integrative Health). Built Dec 13 for all 128 posts. In-text links: at most two per post, on the first mention of a condition or treatment that has a page, never in headings, no words changed (list in `docs/blog-inline-links.md`).
- **Redirects:** old URLs that change go in `public/_redirects` (Cloudflare Pages) and `docs/current-site-urls.md` in the same commit.

## 8. Mobile

- **Short version first on phones (service pages).** The hero has no lede on any screen size (owner, Dec 11; it repeated "What is…") and shows a portrait photo uncropped but narrower (250px); the four fact blocks become one compact checkmark line under the rating; on pages with an `about.video`, the expectation note is hidden (the video does that job); "What is…" shows its first paragraph with a "Read more" button and crops a landscape photo 4:3 (portrait photos and images that set `whole`, such as the Circle of Health, keep their full shape); the conditions list shows 6 with "Show all N conditions" (grouped lists show the first 2 of each group, with tighter spacing); related services become a carousel (one card at a time, arrows and dots); "How it works" steps become a compact list with the number beside each step; the "Why" list is tighter; review cards are only as tall as their own review, with smaller quote text. The Reviews section is deliberately compact on every screen: tighter section padding (`.reviews-sec`) and a smaller heading than other sections. Built with `[data-collapse]` + `.read-more` (global.css): nothing is hidden without JavaScript, and desktop is unchanged.

Most visitors, and most ad clicks, are on phones. Design for a 390px screen first.

- **Test widths:** 360, 390, 430, 768, 1280 and 1440px. No sideways scrolling at any width.
- **Header below 1100px:** logo (38px tall), tap-to-call icon, menu button. The menu opens a full-screen panel with each section as an expandable group plus "Book online" and "Call or text" buttons. Between 1100 and 1239px the desktop header hides the phone number.
- **Sticky call bar below 1100px:** fixed to the bottom, white with `--shadow-callbar`, "Call" and "Text" (outline) and "Book online" (blue), 50px tall, "Text" opens the visitor's messaging app addressed to the office with a starter message (`site.smsHref`), respects the iPhone safe area, hidden while the menu is open. The footer leaves room for it.
- **Tap targets:** at least 44 × 44px (`--tap-min`).
- **Type on phones:** h1 40px, h2 28px, body 17px, form inputs 16px (prevents iPhone zoom), nothing under 13px.
- **Layout on phones:** one column; hero buttons full width; service quick facts in a 2 × 2 grid; the comparison graphic keeps three steps in a row down to 360px.
- **Hover:** nothing important is hover-only.
- **Speed:** WebP images with set dimensions, lazy loading below the fold, fonts with `display=swap`, no heavy scripts. Target good mobile Core Web Vitals (LCP under 2.5s).

## 9. Accessibility

- Text contrast at least 4.5:1 (3:1 at 24px+). `--sky-50` is #e2f1f8 (Dec 16, owner: the old #eef6f9 read as gray), so `--blue-600` links (#006f9e) and `--teal-600` eyebrows (#00778c) were darkened to stay above 4.5:1 on it (also fixes the old `--teal-600` flag); checked with axe on the main pages. Two inherited pairs still fall short and are kept by choice: `--fine` (4.44:1 on white, avoid for new text; use `--ink-muted`), and `--cyan-500` step numerals on `--surface-alt` (2.4:1, decorative numbers with text titles). Diagrams tinted to the section colour must be re-tinted if `--sky-50` changes (`cimt-carotid-hero-sky.webp`, `lab-testing-hero.svg`).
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
