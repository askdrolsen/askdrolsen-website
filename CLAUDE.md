# Working on askdrolsen.com

The new website for OC Integrative Health (Dr. Greg Olsen, D.C., Lake Forest, CA). Astro static site, planned for Cloudflare Pages.

## Source of truth

- **This repository is the source of truth** for the design and for project decisions, not the claude.ai canvases or design-system artifacts.
- `DESIGN.md`: the design rules (writing guidelines, color, type, patterns, mobile, accessibility). Read it before building or changing any page.
- `DECISIONS.md`: what was decided and why, plus open questions.
- `src/styles/tokens.css`: the exact design values.
- **Whenever the design changes, update `DESIGN.md` and add a dated entry to `DECISIONS.md` in the same commit** as the code change. Resolve or add open questions there too.

## Conventions

- Practice facts (phone, address, hours, booking link, menu) come from `src/data/site.ts`.
- Dr. Olsen's training and certifications come from `docs/dr-olsen-credentials.md` (exact names; "certified" only where it says certification).
- Use the shared components in `src/components/` and the templates in `src/layouts/`.
- Service pages: one content file in `src/data/services/` plus a two-line page in `src/pages/<slug>/index.astro`.
- Photos as WebP in `public/images/` with width and height set.
- Check new or changed pages with Playwright screenshots at 360, 390 and 1440px (no sideways scroll) before committing.
- `npm run build` must pass.
- **Videos:** `src/data/videos.json` indexes Dr. Olsen's YouTube videos and Shorts with the pages each fits; check it when building a page (service pages take one as `about.video`).
- **Copy work:** use the copywriting-kit skills (copy-diagnose before rewriting, copy-edit for changes, copy-proof-check for health claims). Where they differ from `DESIGN.md` section 1 or a decision in `DECISIONS.md` (for example the "whole picture" brand line or "life-changing care"), the project rules win.
- **Ads and persuasion:** use copy-that-sells for ad headlines and descriptions and for a landing page's offer section, but skip its urgency, guarantee and outcome-first headline advice (health rules forbid them). Ad text names the service and never tells the reader they have a condition. When tools disagree: project rules (`DESIGN.md`, `DECISIONS.md`) win, then the research in `docs/landing-pages/` (`research.md`, `emotion-research.md`), then either plugin. Run anything with a health claim through copy-proof-check.
