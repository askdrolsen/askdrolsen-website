# Gazelle landing page designs (reference)

Copied on December 17, 2026 from the owner's design canvas **"Gazelle Landing Page"**: https://claude.ai/artifact/NR8X6hVLam8hu94D1k2Mih (last edited Dec 15, 2026). These are designs for a pelvic floor / bladder leakage ad landing page at `askdrolsen.com/gazelle`. They're reference material for building the Pelvic Floor ad campaign's landing page (`docs/keyword-research/`, campaign 2). They are not part of the site build.

**The canvas is the original.** If it changes, copy it again.
- **Viewing:** the `.dc.html` files are the canvas's own format. Open the canvas link to see them rendered.
- **Images:** the files reference images as `/_blob/<id>`. Those images only load on the canvas. Copies are in `assets/`, named by the same id.

## Versions (one page each on the canvas)

| Version | Files | What it is |
|---|---|---|
| 1 | `Main` (phone, office hours), `AfterHours` (phone, closed), `PhoneFull`, `Desktop`, `Headlines` | First version, in the old site's look. The headline swaps per ad group via `?v=` (`Headlines` lists the six approved headlines). After hours, booking online and a call-back request replace "Call now". |
| 2 | `V2Phone`, `V2Desktop` | Content from Bedrock's Gazelle provider pack: a longer "Sound familiar?" list, how it works, the session (about 22 minutes), a typical plan (3 a week for 8 weeks), a comparison of options, 10 FAQs with the full safety list. |
| 3 | `V3Phone`, `V3Desktop` | Version 2's words in the OC Integrative Health design system (Outfit/Figtree, logo teal, seafoam). |
| 4 | `ConceptPulse`, `ConceptClock`, `ConceptTalk` | Three directions: A "Pulse" (the magnetic field as the brand image), B "Your 22 minutes" (clock and 24-dot plan), C "The easy conversation" (texting first). |
| 5 | `V5Phone`, `V5Desktop` | Direction C built out, benefit-led. Includes "No explaining needed. Just say 'Gazelle.'" and a placeholder for a note from Dr. Olsen. |
| **6 (latest)** | `V6Phone`, `V6Desktop` | Version 5 with a call-first first screen: "Bladder leakage. It's common. It's awkward to bring up. We make it easy." then the $99 card, Call and Book online buttons, and "Rather not call? Send us a text". |

The canvas notes (in `canvas.json`) explain each version's changes and what to confirm.

## Decisions recorded on the canvas

- **No result promises.** Don't say leaks will stop or that life will change.
- **No FDA wording.** This was the owner's call. The new site's Pelvic Floor Therapy page later added a verified line ("built on ExMI, according to its maker").
- **Women-only wording is left out.** Men are treated too.
- **Images:** Bedrock's photos are credited "Image © Bedrock Bioscience".
- **Headlines:** the H1 under the big line keeps the search words ("Bladder leakage treatment in Lake Forest…") and swaps to match each ad group.

## Still open on the canvas (to confirm before launch)

- Dr. Olsen writes his 2–3 sentence note. It's still a placeholder.
- Someone watches texts to (949) 859-5192 during office hours, and after-hours texts get a reply the next business day.
- Confirm the plan (3 a week for 8 weeks, then upkeep every 3–6 months) and the safety list against the Gazelle manual.
- Photos: your own chair in your room, and Dr. Olsen's portrait.
- Holiday closures listed for 2026.

## Out of date against the current project

- **Reviews:** the designs show 128 or 129 Google reviews. Use `site.googleRating` from `src/data/site.ts`.
- **Call-back form:** the designs draw a home-made one (name, phone, best time). The site now uses the Adit web form (`AditForm.astro`), and "Text us" is an `sms:` link (DECISIONS.md, Dec 16).
- **Look:** the designs use the OC Integrative Health design system. The site uses its own design (DESIGN.md), with the clinical modern style as a concept. Choose one before building.
- **Missing fact:** the owner confirmed (Dec 11) that the practice is the only Gazelle provider in Orange County. It isn't on these designs.
- **Build & QA Checklist:** one canvas note mentions it. That checklist isn't in this repository.

## Assets

| File | What it shows |
|---|---|
| `assets/af6d69a686cb04b2cc716109714258ad.jpg` | The Gazelle chair in a calm treatment room (Bedrock Bioscience image) |
| `assets/6f2e14d9316d013484ddf34ce897625b.jpg` | The Gazelle chair, with a glow showing the magnetic field above the seat |
| `assets/9d3dfca89ad2413edcc175d34aae52cc.jpg` | Dr. Greg Olsen |
| `assets/467085828a182df5944b3872b6b7cead.jpg` | The OC Integrative Health waiting room |
| `assets/5cd8784256bf5507e14beb58bc7eec79.png` | OC Integrative Health logo (transparent) |

Not copied:
- The white-lettering logo (`6d45c433…`): it is in the OC Integrative Health design system.
- The original logo on white (`7468cbdb…`): unused by the designs.
- One unused photo (`25cfd41d…`).
