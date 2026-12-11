# Project decisions

What was decided for the new askdrolsen.com, why, and what is still open. Newest first within each section. Add an entry (with the date) in the same commit as any change it describes.

## Open questions

| Question | Status / default until decided |
| --- | --- |
| Contact form backend | Form shows a thank-you but sends nothing. Before launch: connect to a HIPAA-compliant form service (signed BAA, no tracking on the page) **or** remove the "What's been going on?" field. |
| Cloudflare Pages | Not connected yet. Build `npm run build`, output `dist`. |
| Old WordPress URL redirects | Decided redirects are in `public/_redirects`; plan in `docs/current-site-urls.md`. All current pages are decided. |
| Other profiles | Facebook, YouTube, Healthgrades etc. for `site.sameAs`, if any. |
| Blog share images | Featured images are WebP; some social networks prefer JPG/PNG for link previews. Revisit if previews don't show. |
| Legal pages | Privacy Policy, Notice of Privacy Practices, Accessibility: linked in the footer, not written. |
| Repo visibility | Repo is public. Fine for a website; can be made private in GitHub settings. |
| Photos | Shot list in `docs/photo-shot-list.md` (carotid scan, 1000px+ portrait of Dr. Olsen, and photos for upcoming pages). |
| PEMF details | Owner (Dec 10): the $199 introductory offer stays (shown as a hero fact and in the cost FAQ); every new patient starts with the $99 exam. Still open: what the $199 includes (e.g. the first three 1-hour sessions?), and whether the Pulse XL Pro has an FDA clearance (the FDA database could not be reached from this session). |
| Neurofeedback details | Confirm: what the feedback is (the current page says a movie; the page now says "feedback, such as a video or sound"); typical number of sessions and session length; what "biofeedback" covers here (the page says body signals such as HRV, breathing and muscle tension); and whether the sensor-placement photo (from the Google Business Profile) was taken at the practice. |
| Brain-Based Therapy details | Confirm the typical number of visits. The "What it is" photo is only 350px; the original would be sharper. |
| Cranial Facial Release details | Confirm: how long each inflation lasts (the page says "a few seconds"), the typical number of visits, and the NST lineage line in the FAQ. A real CFR photo would be welcome (the page uses the video's thumbnail). |
| BrainTap details | Confirm: session length (the other draft says 20 minutes), how BrainTap is booked (on its own, or within other visits), and the light-sensitivity / seizure note in the FAQ. Only one review mentions BrainTap by name (Mascha V.). |
| Functional Neurology details | Confirm the two conditions added beyond the current page ("Concussion recovery", "Brain fog and trouble focusing") and the exam FAQ line that he "may use tools such as RightEye". |
| Vector logo | Only PNGs exist. An SVG original is wanted. |
| Ask Dr. Olsen (video or chat) | Owner idea (Dec 10): a video "ask" or chat with Dr. Olsen on service pages. If added, it can replace the hero photo on phones. |
| Laser Therapy details | Built from the current page (30 seconds to a few minutes per area, low-level/cold laser). The other site draft says "Class IV Low Level Laser", "3 to 15 minutes" and "relief after 1 to 3 sessions"; none used until confirmed. Confirm: which laser (make and model) and whether it is FDA-cleared, typical visit length, a typical number of visits, and whether it is billed separately. Optional: two or three sentences in Dr. Olsen's own words on when he uses laser (a "Why Dr. Olsen recommends it" note), and a research source to link, in place of the other draft's Harvard/NASA/Navy badges. Photos are the owner's two profile picks at about 500px; full-size originals would be sharper. |
| Condition pages: symptoms | Owner note (Dec 10): when building the condition pages, think about the symptom list, e.g. a "Do these sound familiar?" checklist or a short symptom quiz like the one on the other site draft (GoHighLevel, Dec 10). Decide format and whether answers are stored (if so, HIPAA rules apply). |
| Spinal Traction details | Built from the current page. Confirm: typical session length (the other draft says 20 to 30 minutes), typical number of visits, and the contraindications in the FAQ. |

## Design

**2026-12-11 · Portrait photos in "What it is" are not cropped on phones.** Owner: the Functional Nutrition photo was too cropped on mobile. Portrait photos (Functional Nutrition, Spinal Traction) now keep their full shape on phones; landscape photos still crop to 4:3.

**2026-12-11 · Service heroes: headline and hook only.** Owner: drop the second hero paragraph on desktop too, as on phones. It mostly repeated "What it is"; the hero now has one message (headline, hook, buttons) and matches phones. Functional Neurology's "physical therapy for your brain and nerves" line moved into its "in plain words" section. On desktop the hook gets extra space above and below.

**2026-12-11 · Grouped condition lists collapse on phones.** Owner: Functional Neurology's "Conditions we see" was too long on mobile. Grouped lists now show the first two items per group with one "Show all N conditions" button (about 1,065px tall instead of nearly twice that); also applies to Carotid's two groups. Desktop unchanged.

**2026-12-10 · Neurofeedback sensor photo: phones only.** Owner: on desktop the photo under the four steps is an awkward placement. New `steps.figure.phoneOnly` hides it above 600px; on phones it follows the step list.

**2026-12-10 · Spinal Traction leads with Shawn D.'s review.** Owner: the review is strong enough to headline. New optional `hero.feature` puts a review card where the hero photo goes; the traction photo moves to "What it is". Emily K. (car accident, neck) replaces Shawn D. in the reviews row so the review isn't repeated. Note for Dr. Olsen: Shawn's care also included PEMF, adjustments and other treatments, not traction alone; the review is quoted as written, with "Individual results vary."

**2026-12-10 · "How it works" moves below the conditions.** Owner's idea. Standard order is now What it is → Reviews → benefits → Conditions → How it works → $99 band: will it help, is it for me, how easy is it, book. It also stops the dark conditions section from sitting on the dark $99 band. The steps' own "Schedule your $99 exam" prompt is removed because the $99 band now follows directly.

**2026-12-10 · Standard order: benefits right after the reviews.** Owner: move Shockwave's "Why patients choose shockwave first" up like Laser, and make it the standard. Every service page now goes What it is → Reviews → benefits → How it works → Conditions → $99 band (`lead: 'conditions'` swaps benefits and conditions; no page uses it now). Supersedes the Laser-only entry below.

**2026-12-10 · Laser: benefits right after the reviews.** Owner: "How laser therapy helps you heal" should be higher. Treatment pages can now set `lead: 'benefits'`; Laser goes What it is → Reviews → How it helps → How a session works → Conditions.

**2026-12-10 · Test menu goes white after the reviews.** With the benefits section gone, "What we can test" sat right under the sky reviews band, so two sky sections ran together. When a page has no benefits it is white, with sky-tinted cards.

**2026-12-10 · Qualifying words instead of a separate "results vary".** An expectation worded with a qualifier ("Many patients notice improvement…") already says results are not universal, so it needs no extra "Results vary" (owner). Testimonials keep "Individual results vary." beside them, and the footer keeps it too.

**2026-12-10 · Shorter service pages on phones.** The owner found the Shockwave page too long on mobile and the review section too tall. Phones now get a short version first (details in DESIGN.md, Mobile): no hero lede, square hero photo, "Read more" in "What is…", 6 conditions with "Show all", a swipeable related row, and review cards sized to their own text. Desktop unchanged.

**2026-12-10 · Pill buttons.** The owner preferred the rounded (pill) buttons from the modern refresh, so every button is a pill again, including the cyan "Schedule here" buttons. The rest of the original design stays.

**2026-12-10 · Back to the original design; options for Dr. Olsen.** The owner chose to build the site out in the original design (as saved on branch `archive/design-original` before the modern refresh) and show Dr. Olsen a few alternatives before deciding: Concepts B2 (sleek medical), B (clinical modern) and C (calm and grounded, in the exact brand colours, light blue hero), in the preview. The modern refresh is reverted (all-caps labels, square cyan buttons, 6px buttons, big serif step numerals, divided condition rows, FAQ as a list). Kept from since: the Home page (benefit-first hero over the waiting room; its struck-through line and checks keep the logo green via `--accent-dot`), reviews, copy and the other pages. Exact brand colours found in the current askdrolsen.com theme, for whichever design is chosen: navy #133055, blue #007498, green #009344, footer #071629. The refresh and every test stay on branches (`experiment/modern-refresh`, `experiment/sleek-medical`). Replaces "Modern refresh of the design" below.

**2026-12-09 · Home page: benefit first, over the office.** Replaces the first Circle of Health version the same day. The owner rejected the hero photo and judged the six-system explorer too complex: it sold a feature (how Dr. Olsen thinks) rather than the benefit (someone finally finds out what's wrong and gives you one plan). Copy redrafted with landing-page-copy from repo facts; layout chosen through the frontend-design workflow (brief, plan, check against generic defaults). The hero names what readers have already been through, struck through, then the promise; it sits over the owner's waiting-room panorama (owner's choice over a portrait). The Circle of Health is now one link to Our Approach. Team photo from Google for "Your doctor". The contact form panel fix from the first version stays. To confirm with the owner: the struck-through lines and "our team walks you through costs before you begin".

**2026-12-09 · Modern refresh of the design.** The owner found the earlier OCIH design system "more modern" but liked the current design's credibility. Two tests (serif and sans headings) were built on the Shockwave page; the owner chose the serif one. Kept: colours, fonts, layout, content. Changed: no all-caps anywhere (eyebrows, breadcrumbs, labels, footer headings, CTA buttons are sentence case); a small dot in the logo's green before every eyebrow; pill buttons; 20px corners on photos and cards; numbered steps in pale-green discs; condition rows rounded with green check circles; FAQ items as separate cards; rounded form inputs; upright offer quote; a soft circle behind the service hero photo. Why: friendlier and more current without losing the doctor's-practice tone, and it finally ties the site to the logo's green. The original is kept on branch `archive/design-original` (and as saved copies of the three service pages in the preview); the tests stay on `experiment/modern-refresh` and `experiment/ocih-blue-theme`. Replaces "Conditions as divided rows" below.

**2026-12-09 · No sidebar booking box.** The current site's service pages have a dark right-hand column (photo, "Schedule your appointment for …", button, long reviews). Not carried over: the pinned header keeps booking in reach on desktop, a sidebar squeezes the content, it drops to the bottom on phones anyway, and its pieces (service photo, booking button, reviews) already appear through the new pages.

**2026-12-09 · Booking prompt after "How it works".** The header (desktop) and call bar (phones) keep booking always in reach, but four or five sections passed between the hero buttons and the $99 band with no in-page invitation. Service pages now end "How it works" with a light one-line prompt (button plus "or call or text"), not another band. Phones and tablets only (owner): on desktop the pinned header already shows Schedule.

**2026-12-09 · Conditions as divided rows, not tiles.** With 7 conditions in 3 columns the tile grid left an empty gray block. The list is now rows with a thin divider under each item, like the Carotid two-column lists, on every service page.

**2026-12-09 · Carotid hero shows both full arteries.** The flyer's diagram cut off the outer branches of both arteries. The hero now uses the centre of the full VasoLabs report graphic (face, neck and both complete Y-shaped arteries, labels removed), tinted to the hero blue with its left and right edges faded so the cut leader lines don't end abruptly.

**2026-12-09 · Diagrams blend into the section.** The carotid diagram's near-white background showed as a gray box on the blue hero (owner's question). Diagrams now get their background tinted to the section color and are saved lossless, so they float on the page; photos keep their rounded edges.

**2026-12-08 · Leaner $99 band.** The line under the offer ("Self-pay · Call or text … · full address") was a lot to read. Now the band is just the eyebrow, the $99 title, an optional review and "Schedule here", with "or call or text" and a large phone number under the button. The line under the title is gone (owner: no "Self-pay", no extra subtext), and the address is left to the footer. Applies on every page.

**2026-12-08 · Lead with the Google rating.** With 129 Google reviews, nearly all five-star, the reviews are one of the strongest selling points, so a "5.0 · 129 Google reviews" badge (linking to the Google profile) sits under the hero buttons. 5.0 is what Google shows on the profile, per the owner. Then three more steps: service-page reviews moved up to right after "What is…" (they were 7th, after the $99 band; reviews answer "does it work for people like me?" right after people learn what the treatment is, and the hero already carries the rating badge), on the soft blue background with "How a session works" switched to white to keep the alternation; a short review in the $99 band, where people decide to book; and the rating badge in the footer's closing section on every page. Still to do: a full Online Reviews page with topic filters, and a review strip high on the Home page.

**2026-12-08 · Reviews swipe on phones; FAQs start closed.** Three stacked review cards were a long scroll on phones, so below 700px they become a sideways swipe carousel with dots (CSS scroll-snap, no library). Every FAQ question now starts closed (the first used to be open). Both apply site-wide.

**2026-12-08 · Smaller portrait hero photos.** The 4:5 Shockwave hero photo at 420px wide was taller than the text beside it and, on phones, pushed the quick facts far down. Portrait hero photos are now 360px wide on desktop and 280px on phones and tablets, never cropped (square crops cut off either Dr. Olsen's head or his hand; the owner preferred a smaller, whole photo).

**2026-12-08 · Sleeker expectation note.** The owner found the pale-blue bordered box with an uppercase label dated. Now a white card with a soft shadow that overlaps the photo, with a small icon and a serif sentence-case title.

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

**2026-12-11 · Functional Nutrition page.** Third Integrative Care page, same plain-words layout. From the current page: nutritional counseling, foods to avoid and meals for energy and immunity, supplements, customized weight-loss programs, a plan the patient can stick with, and its condition list. Left out: "tell with certainty", "permanently lose weight", "reversal of type II diabetes". Hero: Paul P.'s review (liver not functioning well; retested six months later almost normal, working alongside her own doctor). The dispensary photo from the Google Business Profile export sits in "What it is". Reviews: Vicki M. (foods and supplements for candida), Catherine C., Shanda W. (55 lbs by changing her eating); Airma L. in the $99 band. To confirm: the condition list as on the current page (it includes Alzheimer's, Parkinson's and Crohn's).

**2026-12-11 · Functional Medicine page.** Second Integrative Care page, same plain-words layout as Functional Neurology. From the current Integrative Health page (which redirects here): find the why behind symptoms, whole-body systems view, thorough history and exam, testing if needed, a natural plan (nutrition, supplements, lifestyle, stress, toxins), unhurried time with Dr. Olsen. Hero: Terri B.'s review (dismissed by primary care; blood work and a food sensitivity test found the cause of her fatigue). Checklist of 8 signs; side-by-side ("Which treatment fits this symptom?" vs. "Why is this happening in your body?", kept non-adversarial); conditions grouped from the reviews and the test menu (energy and mood; gut and food; hormones and metabolism; immune and inflammation). Reviews: Ambika S., Catherine C., M P. No "why" section (as on Functional Neurology). The Circle of Health graphic sits beside "Your body works as one system" in "What it is" (owner's idea; supporting the point, not leading the page as it did on the first Home version).

**2026-12-11 · "Why" sections only where they add something.** After Functional Neurology's was cut, the benefits section was removed from Brain-Based Therapy (it mirrored Functional Neurology) and Neurofeedback (half its points repeated the hero facts). Shockwave and Spinal Traction keep their "before surgery" points but drop "Part of a whole-person plan" (and Shockwave's "Drug-free relief"), which repeated the hero. Laser, CFR, Carotid, Stress Response, BrainTap and PEMF keep theirs.

**2026-12-11 · Functional Neurology: no "Why patients come in".** Owner: it didn't add much; the checklist and the plain-words side-by-side already make the case. The page goes reviews → conditions → How it works → $99.

**2026-12-11 · Step 1 everywhere: "Consultation & exam".** Owner: the first visit is always the comprehensive consultation and exam. Step 1 of "How it works" on every service page is now titled "Consultation & exam" and starts "A comprehensive first visit…" (no price there; owner: the $99 band right below covers it).

**2026-12-11 · Functional Neurology rebuilt to explain what it is and why to come in.** Owner: explain it in clear, simple terms and say why a patient would want it; a different layout is fine. New order: hero ("Dizzy, foggy or in pain, and told your tests are normal?"; "physical therapy for your brain and nerves") → "Does this sound familiar?" checklist (8 relatable signs; the closing note and button were removed by the owner) → "Functional neurology, in plain words" with a side-by-side (a standard exam asks "Is anything damaged?"; functional neurology asks "Is everything working as well as it should?") → reviews (a dropped-calls analogy was tried and removed; the two cards make the point) → conditions grouped (head and brain; balance and movement; nerves and pain; sleep and resilience) → Measure, Train, Re-check → $99. "Concussion recovery" and "brain fog" added to the conditions (the practice has a Concussion page; brain fog is on its CFR page).

**2026-12-11 · Functional Neurology page.** First Integrative Care page, on the service template with `section: 'Integrative Care'` for the breadcrumb. From the current page: catch subtle nervous-system problems early; the three keys (where, the right stimulation, the right amount) become the four steps; vision, sound, smell, movement and balance exercises; supported by functional medicine and nutrition; same condition list as Brain-Based Therapy. Hero: Maria B.'s review (balance disorder, vestibular migraine; "the first doctor who took his time"); RightEye is mentioned only as one tool in the exam FAQ (owner: it is one tool among many, not the highlight). Dr. Olsen's "Is It Your Brain…?" video in "What it is" (a burned-in subtitle cropped off its thumbnail). FAQs explain how it differs from a neurologist and from brain-based therapy. Reviews: Monica G., Brenda G., Khali B.; Terri B. in the $99 band.

**2026-12-10 · BrainTap Therapy page.** Eleventh and last service page in the Services menu. Hook: "Stressed, wired or running on empty?" Hero: the owner's pick, the photo also used on the Laser Therapy hero (a patient in the BrainTap headset under the laser); the headset close-up moved to "What it is". Explained in plain words: light, sound and a guided audio session lead to the relaxation response; used alone and alongside other care. Reviews: Mascha V. (BrainTap "so soothing"), Erin S., Terri R.; Airma L. in the $99 band. Left out from the other draft: "ear meridians", "equivalent to 3-4 hours of sleep", "drastically improving treatment retention", session counts.

**2026-12-10 · Cranial Facial Release page.** Tenth service page. Leads with Heath B.'s review in the hero (21 months of non-stop headache). Dr. Olsen's CFR video in "What it is". The balloon process is described honestly as intense but over in seconds. Reviews: Thomas M. (6 sessions; memory and energy), Joel M. (flew in from Hawaii; breathing), Chris T. Conditions from the current page. Left out from the other draft: "dramatically improving thyroid", CSF-pumping claims, "4 to 6 sessions", "2 to 3 seconds".

**2026-12-10 · "How it works": one line per step, on every service page.** Owner agreed after trimming Brain-Based Therapy. The section now sits right before the $99 band, so its job is "this is easy"; short steps do that better and cut phone length. Practical, reassuring facts stay; longer explanation lives in "What it is" and the FAQ. Intro lines removed (Shockwave, Carotid).

**2026-12-10 · Brain-Based Therapy page.** Ninth service page, from the current page: the brain loop explained in plain words, the neurological exam, therapy to one side of the body for the opposite side of the brain, gentle adjustments and light, sound, smell, heat and eye-movement stimulation. Hook: "Headaches, dizziness or pain that no scan or specialist can explain?" Reviews: Michelle R. (neurological disorder), Patricia P. (afraid of adjustments; gentle functional neurology), Jenean H. (neurological problems after Covid); Jordan M. in the $99 band. Photos (owner swapped them the same day: one looked like an adjustment, the other unclear): Michelle R.'s review as the hero feature (no photo fit); the RightEye eye-tracking photo is saved for the Functional Neurology page (owner: it fits there better); "What it is" shows Dr. Olsen going over results with a young patient (owner's pick; only a 350px copy exists, so a larger original would be sharper). A drawn brain-loop diagram was tried and dropped (owner: not a clean medical look, and people may not understand it); the plain-words loop paragraph does the explaining. Condition list kept as on the current page, including early Alzheimer's symptoms, MS symptoms and low immunity (owner: those are fine).

**2026-12-10 · Neurofeedback & Biofeedback page.** Eighth service page, from the current page (sensors only read brain waves; the movie plays on the target pattern; Dr. Olsen certified; its condition list; "several studies show it can help with ADHD symptoms"). Hook: "Trouble focusing, anxious, or not sleeping well?" Dr. Olsen's HRV video in "What it is"; a sensor-placement photo under "How it works". Reviews: Linda A. (ADHD, calmer), Maria B. (Yelp; anxiety and panic), Shanda W. Left out from the other draft: "permanent", "highly effective for ADHD", "20 to 40 sessions", brain-wave jargon. Also fixed: Emily K.'s review on Spinal Traction is from Yelp, not Google.

**2026-12-10 · PEMF: $199 introductory offer kept; always the $99 exam first.** Owner's answers. The offer shows as a hero fact ("$199 intro offer · For new PEMF patients") and in the cost FAQ; the referral FAQ says every new patient starts with the $99 exam.

**2026-12-10 · PEMF Therapy page.** Seventh service page, from the current page and its FAQ (Pulse XL Pro; table, chair, pads and paddles; fully clothed; 30/60/90-minute sessions; start with three 1-hour sessions within about 10 days; who should not have it; no referral; paid directly). Benefit-first hook: "Worn down by pain, fatigue or a slow recovery?" Left out: "recharge every cell", cell "voltage" claims, NASA, toxin claims, and the FDA history as written. Reviews: Shawn D. and hkymom46 (both mention PEMF), Scott M. (energy). Photos from the Google Business Profile export: Dr. Olsen with a patient in the PEMF chair (hero), and the PEMF room.

**2026-12-10 · Laser claims fact-checked.** A research check of the other site draft's laser claims (PubMed/PMC reviews, FDA 510(k) records, NASA, MGH):
- The Harvard/NASA/US Navy/pro-sports "used by" badges imply endorsement and are overstated (research only, mostly early LED work); "70 countries" has no source. Don't use any of them.
- The mechanism claims (ATP, fibroblasts, new blood vessels) rest mostly on cell and animal studies.
- "Highly effective for neuropathy" is not supported; the best human evidence is short-term pain relief for knee arthritis, neck pain and plantar fasciitis.
- "Class IV low level laser" contradicts itself; "1 to 3 sessions" has no support.
- Laser devices are FDA-*cleared* (not approved), usually for temporary relief of minor muscle and joint pain and increased local circulation. Quote the clinic's own device indications once known.

Our pages were softened to match: Laser's hook, "What is", "How it helps" ("Rebuilds damaged tissue" became "Supports healing"; "including nerve pain" dropped) and the how-it-works FAQ. Shockwave's "break down adhesions and calcification" became "break down calcium deposits in tendons" (the shockwave evidence is for calcific tendinitis).

**2026-12-10 · Spinal Traction Therapy page.** Sixth service page, from the current page's facts with benefit-first copy ("…so you can move and sleep without pain, and without surgery"). Reviews: Shawn D. (bulging discs, numbness gone), Robbie W. (10 years of back pain and sciatica), Steve R. (pinched nerve in the neck), quoted verbatim. Shivanayaki S.'s disc review is not used: she says she had not had traction yet. Not used from the other draft: "draws herniated disc material back into place", "16 structural issues", session length.

**2026-12-10 · Laser: "How does laser therapy work?" FAQ.** The other site draft has a full "cellular level" section in jargon (cytochrome c oxidase, C-fiber nociceptors). One plain-language FAQ answer covers the science instead. Its "trusted worldwide" badges (Harvard, NASA, US Navy, pro sports) are not used: unsourced, and they imply endorsement.

**2026-12-10 · Root Cause Lab Testing explainer video.** A 45-second animated video (Remotion; source kept outside the repo) in the "What is" side column: labs "normal" but you don't feel right → normal vs. optimal range ("Spot changes early, while there's time to act") → "A plan built on your results" → "Would you rather guess or test?" and the $99 exam. Benefit-first, clean minimal style, burned-in captions, designed thumbnail. Self-hosted at `public/videos/` (1.25 MB), plays in place on click. Says "standard labs", never "Western medicine", and stays non-adversarial. Dr. Olsen should approve the wording before launch.

**2026-12-10 · Laser Therapy sells harder.** The owner liked how the other site draft sells laser. Borrowed its structure, not its unverified claims: a "How laser therapy helps you heal" section (inflammation, nerve pain, tissue repair, blood flow), the laser + shockwave pairing, a four-step session ending "Each visit builds on the last", a pain-medication FAQ, and Lulu J.'s shoulder review. Left out: Harvard/NASA/"70 countries", Class IV, minutes and session counts.

**2026-12-10 · Laser Therapy page.** Fifth service page, from the current page's facts. Benefit-first hook; the old page's unsourced claims (Harvard, NASA, "70 countries", "one of the top in California") are dropped. No visit counts until Dr. Olsen confirms them. Reviews are pain and injury reviews (none mention laser by name). Photos: the owner's two picks from the Google Business Profile (patient under a hands-free laser head; laser heads over the abdomen), uncropped.

**2026-12-10 · Root Cause Lab Testing: no "What testing can help you with".** It repeated the hero, "What is" and "When testing can help" ("normal" results three times). The page goes What is → Reviews → What we can test → How it works → When testing can help. `benefits` is now optional in the service template.

**2026-12-10 · Root Cause Lab Testing page.** Built from the owner's "Power of Testing" page design and OAT doc, then reworked the same day (owner): the page covers the practice's full testing suite, not the OAT. A new "What we can test" grid (`testMenu`, `TestMenu.astro`) lists 12 areas based on the Vibrant Wellness test menu the owner pointed to (gut, hormones, heart and metabolic, food sensitivities, toxins and mold, nutrients, cellular health, immune, brain and nerves, infections, genetics, whole-body baseline); collection by blood draw or at-home kit and 2–3 weeks to results also follow Vibrant's process. Labs are out of pocket (FAQ). The hero is a custom illustration of a results panel (`lab-testing-hero.svg`) instead of a photo. To confirm with the owner: that Vibrant (or which labs) the practice uses, so the 2–3 weeks and blood/at-home details hold for every test.

**2026-12-10 · Stress Response Evaluation: lead with what it helps with.** The owner, reading as a patient, couldn't tell why to get the evaluation. New hook (owner's wording) and a "What it can help you with" section right after the reviews: understand why you feel this way, know which way you're stuck (on or low), a plan built on your results. The seven measurements stay in the FAQ. Open: whether patients retest to track progress (would add a fourth point), and what typically follows for "stuck on" versus "stuck low".

**2026-12-09 · Stress Response Evaluation copy review (copywriting-kit).** "Who it can help" (wired but tired, poor sleep, focus…) now comes right after the reviews and the seven technical measurements after "How it works" (`lead: 'conditions'`), so readers learn it is for them before reading about skin conductance. The hero no longer repeats "so your care plan fits the way your body works" (kept in "What it is"). "Reflect arousal" became "reflect how activated your stress response is"; "upper trapezius" became "shoulder and upper-back muscles". Mascha V.'s quote is trimmed so it no longer advertises BrainTap.

**2026-12-09 · Stress Response Evaluation is booked through the $99 exam.** Confirmed by the owner. The FAQ now says to start with the $99 New Patient Consultation & Exam, "a comprehensive evaluation" (the owner's word; no session length is given). Cost and insurance are not mentioned.

**2026-12-09 · YouTube video index.** `src/data/videos.json` lists Dr. Olsen's videos and Shorts with the pages each fits, from the channel's free public feed (latest 15 uploads, May–Aug 2025; older ones need the YouTube API or a list from the owner). Strong match for a built page: "Heart Rate Variability Explained" (Stress Response Evaluation). "The Power of Shockwave" is on the channel but the owner chose not to use it. Two Cranial Facial Release Shorts look like duplicate uploads.

**2026-12-09 · YouTube access; video panel kept as designed.** The project environment now allows i.ytimg.com, www.youtube.com and www.youtube-nocookie.com, so the player could be tested: it loads and fills the panel (fixed a bug where the click-loaded player was unstyled). The video's own YouTube thumbnail (a yellow "Her brain, rebalanced" before/after) is used on the panel at the owner's request, after Claude flagged it as off-brand; the panel takes the thumbnail's 3:2 shape until played, then 16:9, with the video's name in a caption.

**2026-12-09 · Stress Response Evaluation: Dr. Olsen's video and the sensors photo.** The owner's YouTube video of Dr. Olsen explaining the evaluation sits in "What it is" as a click-to-play panel (no YouTube requests until clicked, privacy-enhanced player). The owner's photo of Dr. Olsen wearing the sensors (600 × 600) is shown under "How it works" at 420px, where it stays sharp; it is too small for the hero, which keeps the tablet photo. A full-size original of the sensors photo would make a better hero.

**2026-12-09 · Stress Response Evaluation page.** Built at `/stress-response-evaluation/` from the owner's doc of the same name: the fire-alarm explanation, the seven measurements (EEG, HRV, heart rate, breathing rate, hand temperature, skin conductance, shoulder sEMG), the four steps, who may benefit, and "what this evaluation is and isn't" (as the white note). As a test page, the seven measurements sit right after the reviews. Hero photo: Dr. Olsen reviewing readings on a tablet with a patient wearing a sensor (Google profile, 884px). Reviews are about stress, anxiety and the nervous system; none mention the evaluation by name. Not in the doc, so left out: session length, cost and insurance (booking through the $99 exam confirmed later).

**2026-12-09 · Carotid copy review (copywriting-kit).** Fixes: "Symptoms worth checking" contradicted "before symptoms start" and implied the scan explains neuropathy, cognitive decline, fatigue and stiffness, so high blood pressure moved to Risk factors and the rest are now "Also worth discussing with Dr. Olsen" (owner's choice). The 5 reasons section moved up to right after the reviews on test pages (people need "why bother?" before the logistics). The "plaque builds quietly" line, repeated three times, now appears once. Paul P.'s liver-results review was swapped for Rita B.'s (testing and dementia).

**2026-12-09 · Real CIMT images on the Carotid page.** The owner supplied 43 de-identified CIMT ultrasound frames (no patient name, date or ID burned in; only machine settings and LT/RT) and the full VasoLabs report graphic. "What it is" now shows a real long-view scan of a carotid artery with a caption explaining what you see; "How the test works" ends with the sample report ("no plaque noted" in all eight sections). The hero keeps the carotid diagram. Before using any other scan image, check it for patient details.

**2026-12-09 · Carotid hero shows the artery diagram; age 40.** The 600px consultation photo looked blurry in the hero, so the sharp carotid diagram from the CIMT flyer moved up to the hero until a real photo of the scan exists; "What it is" keeps the VasoLabs note on its own. The risk-factor list now says "Over age 40" (owner), replacing "45+ (men) or 55+ (women)". Photo needs are tracked in `docs/photo-shot-list.md`.

**2026-12-09 · Carotid page: more from the owner's CIMT flyer.** The "Why" section is now the flyer's 5 reasons to check plaque (heart attack, stroke, TIA, vascular dementia, peripheral artery disease); wording softened to "can" / "often" where the flyer stated outcomes flatly. Added the flyer's disclaimer ("Screening information only; not a diagnosis…") under the conditions note, and "or simply want peace of mind" to that note. Scan time stays 5–10 minutes (owner; the flyer's "15 minutes" is out of date). Not used: the sample VasoLabs report image (wide and small-print, unreadable on phones) and the flyer's statistics (89% CAFES-CAVE figure and "8 in 10 patients scanned have plaque") until checked against their sources.

**2026-12-08 · CIMT scans are booked through the $99 exam.** Confirmed by the owner. The hero button ("Schedule your $99 exam") stays, and the cost FAQ now says to start with the $99 New Patient Consultation & Exam, where Dr. Olsen says whether a scan makes sense.

**2026-12-08 · Carotid Ultrasound page.** Built at `/carotid-ultrasound/` (the menu's address; the owner's draft used `/cimt-testing/`, which was never live) from the owner's CIMT draft: VasoLabs, 5–10 minute scan, no fasting, painless, report within days, not covered by insurance. Hook kept broad ("Family history, high cholesterol, or just want to know where you stand?"). Two condition lists (risk factors, symptoms worth checking). No reviews mention carotid testing, so the page uses reviews about testing, prevention and heart issues. There is no real photo of the scan; the hero uses a consultation photo until one exists (the blog's carotid image is an illustration, not a photo).

**2026-12-08 · Shockwave hook: broad, not a condition list.** "Heel, elbow or shoulder pain…" risked people with back, knee or hip pain thinking the page wasn't for them (owner's concern). The hook is now "Chronic pain or an injury that hasn’t healed on its own?"; specific conditions stay in the conditions list. A "Common uses" quick fact was considered and skipped for the same reason.

**2026-12-08 · Shockwave copy: who it's for, what's different, what the $99 covers.** A copy diagnosis (copywriting-kit skill) found the hero didn't say who the page is for or why choose this practice, the conditions came fifth, and the page never connected "Schedule an evaluation" to the $99 exam. Changes: the hook names heel, elbow and shoulder pain; the lede says Dr. Olsen makes shockwave one part of a single coordinated plan; the hero button says "Schedule your $99 exam" (all service pages and Our Approach); step 1 and the cost FAQ say the first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation that does not include a shockwave session. Shockwave session prices stay unpublished (owner's choice). The conditions list keeps every item but leads with the strongest tendon and fascia uses; neuropathy and osteoarthritis are last. Still open: no shockwave-specific reviews yet.

**2026-12-08 · Shockwave photos from Google.** Both Shockwave photos now come from the Google Business Profile export (sharper than the old 600px one). Hero: Dr. Olsen treating a knee, an uncropped 4:5 portrait. "What it is": shockwave on a patient's shoulder, uncropped. Two other photos (him hunched over the handpiece; him posed beside the machine) were tried in the hero and rejected by the owner as odd. Lesson: the hero photo should show the treatment happening, with Dr. Olsen engaged with the patient.

**2026-12-08 · Reviews saved in the repo; hours from Google.** The owner's Google Business Profile Takeout export gave 129 Google reviews (111 with text) and the real office hours: Mon, Wed, Fri 8:30–5:30; Tue, Thu 8:30–4:00; weekends closed (the old site said Mon–Fri 8:30–5:00). Reviews live in `src/data/reviews/google.json` (from Takeout) and `src/data/reviews/current-site.json` (the 65 Google, Yelp and Facebook reviews on the current Online Reviews page). Names are shortened to first name and last initial. Pages pick excerpts from these files; excerpts keep the reviewer's words, with "…" for cuts. Shockwave now shows three pain-related reviews (none mention shockwave by name yet).

**2026-12-08 · `/about/` redirects to Our Approach.** Same as the current site. "About" is a menu heading over Our Approach, New Patient Experience and Meet Dr. Greg Olsen, so no separate About page.

**2026-12-02 · Every blog post is bylined to Dr. Greg Olsen, D.C.** He writes or reviews them; a single named, credentialed author strengthens search and AI-answer credibility. (WordPress had 94 under the office account.)

**2026-12-02 · `/survey/` is no longer needed.** Redirects to the home page.

**2026-12-02 · Blog images stay as they are for now.** Many older featured images are stock or AI-generated graphics from the current site; fine for launch, replace over time.

**2026-12-02 · Blog kept and migrated.** All 128 WordPress posts (2016–2026) moved into `src/content/blog/` with their original URLs (`/<slug>/`), dates, categories (near-duplicates merged), featured and inline images (WebP), and 12 Vimeo videos. `/blog/` lists them 12 per page; old category, tag and author archives redirect to `/blog/`. "Health Blog" added to the About menu. Posts end with an about-the-author card and an education disclaimer.

**2026-12-02 · Acupressure, Massage Therapy and Personal & Auto Accident Chiropractor are no longer pages.** Their URLs redirect to `/chiropractor/`.

**2026-12-02 · Chiropractic Care stays at `/chiropractor/`; Brain-Based Therapy gets its own page at `/brain-based-therapy/`** (distinct from Functional Neurology), listed under Services.

**2026-12-02 · Office hours: Mon–Fri 8:30–5:00, weekends closed** (from the current site; earlier draft hours were wrong).

**2026-12-02 · Profiles linked.** Google Business Profile (`/g/1tfdz4l3`, share link https://share.google/eV9DBW3V4Ey69nqGn) and Instagram @askdrolsen added to structured data and the footer.

**2026-12-02 · Shockwave copy edits.** Removed "in Lake Forest, CA" from the intro (already in the headline); "pleasant soreness" became "mild soreness". The hero photo's original filename says laser therapy but shows the shockwave device, so it is named and described as shockwave.

**2026-12-01 · Sitemap.** Home; About (Our Approach, New Patient Experience, Meet Dr. Greg Olsen); Integrative Care (Functional Neurology, Functional Nutrition, Functional Medicine, Chiropractic Care, Pelvic Floor Therapy); Conditions (Cognitive Decline, Thyroid Transformation, Peripheral Neuropathy, Chronic Pain, Concussion, Vertigo & Dizziness); Services (PEMF, Biofeedback/Neurofeedback, Laser, Cranial Facial Release, Spinal Traction, Root Cause Lab Testing, Stress Response Evaluation, Brain Tap, Carotid Ultrasound, Shockwave); Patients' Talk (Online Reviews, Video Testimonials, Written Testimonials); Contact (Schedule an Appointment, Insurance and Payment, Patient Forms). Lives in `src/data/site.ts`.

**2026-12-01 · Not yet placed in the sitemap:** drafted pages for Clinical Thermography, RightEye, CNS Vital Signs, SinusKey and the Healthspan Program. Suggested home: a "Diagnostic Testing" group under Services.

## Technical

**2026-12-02 · Redirects file.** `public/_redirects` (Cloudflare Pages format) holds every old-URL redirect decided so far; `docs/current-site-urls.md` tracks the plan.

**2026-12-02 · Blog migration script.** `scripts/migrate-blog.py` converts WordPress REST API output (cleans markup, maps changed internal links, downloads and compresses images). Kept for reference or a re-run before launch to pick up new posts.

**2026-12-02 · SEO and GEO foundation.** Site-wide structured data (practice with hours, Dr. Olsen as `Person`, website) on every page, linked by `@id` to page-level FAQ, breadcrumb, `AboutPage`/`MedicalWebPage` and `MedicalTherapy` markup; generated `sitemap-index.xml`; `robots.txt`; 1200×630 share image; titles and descriptions trimmed to length; 404 page `noindex`. AI crawlers are allowed: being cited in AI answers is a way for patients to find the practice.

**2026-12-02 · Keep the current site's exact URLs.** Menu links changed to match existing addresses: `/pemf/`, `/neurofeedback-biofeedback/`, `/braintap-therapy/`, `/insurance/`, `/privacy/` (instead of new names).

**2026-12-02 · Pulled the current site's images and page list.** 168 images from its sitemaps: 28 real practice photos and diagrams converted to WebP in `public/images/library/`; stock photos, banners and blog images not imported. Most are 600px or smaller, so they're shown small until originals arrive. Inventory: `docs/image-inventory.md`. Page and blog URLs: `docs/current-site-urls.md`. A personal environment allowing `www.askdrolsen.com` was created for this.

**2026-12-02 · Photos as WebP.** Photos from the current site converted to WebP (roughly 40KB instead of 420–450KB).

**2026-12-02 · Private preview links.** `scripts/make-preview.py` packages the built site for a claude.ai preview page until Cloudflare preview deployments are set up. Current preview: https://claude.ai/artifact/GkCH4k2txC4in7wbMRH3gj

**2026-12-01 · Astro static site on Cloudflare Pages, code in GitHub** (`askdrolsen/askdrolsen-website`). Fast, cheap, good for SEO, and every change can get a preview link. Building in code (not a design canvas) so pages can be tested in a real browser at phone and desktop sizes.

**2026-12-01 · Keep existing URLs where they exist.** `trailingSlash: 'always'` matches WordPress (`/our-approach/`, `/chronic-pain/`, `/reviews/`, `/contact-us/`, `/functional-neurology/`, `/concussion-care/`, `/thyroid-transformation/`, `/cognitive-decline/`, `/peripheral-neuropathy/`). Changed URLs get redirects before launch.
