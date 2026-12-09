# askdrolsen.com

The new website for OC Integrative Health (Dr. Greg Olsen, D.C., Lake Forest, CA).

- **Built with:** [Astro](https://astro.build), a static site generator.
- **Hosting (planned):** Cloudflare Pages, deployed automatically from this repository.
- **Design rules:** [`DESIGN.md`](DESIGN.md) (source of truth), with exact values in `src/styles/tokens.css`.
- **Decisions and open questions:** [`DECISIONS.md`](DECISIONS.md).
- When the design changes, update both files in the same commit as the code.

## Where things are

| Path | What |
| --- | --- |
| `src/data/site.ts` | Phone, address, hours, booking link and the full menu (sitemap). Change practice details here once. |
| `src/styles/tokens.css` | Colors, fonts, spacing and sizes from the design system. |
| `src/styles/global.css` | Shared styles: sections, headings, buttons. |
| `src/components/` | Header (desktop dropdowns and mobile menu), Footer, phone call bar, and shared sections: OfferBand ($99), Reviews, Steps, Faq, ContactSection. |
| `src/layouts/ServicePage.astro` | The Service / Therapy page template. |
| `src/data/services/` | One content file per service page (see `shockwave-therapy.ts`). |
| `src/layouts/Base.astro` | The page shell every page uses. |
| `src/pages/` | One folder per page. `our-approach/index.astro` becomes `/our-approach/`. |
| `public/images/` | Logo, photos and the share image; `library/` holds practice photos from the current site. |
| `docs/` | `image-inventory.md` (every photo, size, alt text), `current-site-urls.md` (current pages and blog posts with redirect plan). |

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/our-approach/.

## Adding a service page

1. Copy `src/data/services/shockwave-therapy.ts` to a new file and replace the content.
2. Create `src/pages/<slug>/index.astro` that renders `<ServicePage service={...} />` (copy `src/pages/shockwave-therapy/index.astro`).
3. Put photos in `public/images/` as `.webp`.

## Blog

Posts are Markdown files in `src/content/blog/` (front matter: title, description, date, author, categories, image). The file name is the URL: `my-post.md` → `/my-post/`. Images go in `public/images/blog/`.

## Private preview link

`npm run build && python3 scripts/make-preview.py <folder>` packages the site for a claude.ai preview page (links rewritten to work there). Copy `scripts/preview/index.html` (the preview's start page) and `public/images/og-default.jpg` (as `thumb.jpg`) into `<folder>`, then republish to the same preview link: https://claude.ai/artifact/GkCH4k2txC4in7wbMRH3gj (over 255 files, so publish in batches). After publishing, list the preview's files and check that every image the pages use (`grep -rhoE 'images/[^"]+' --include=*.html`) is in the listing: a new image must be published with the page that uses it.

## Cloudflare Pages settings (when ready)

- Build command: `npm run build`
- Output directory: `dist`

## Before launch

- [ ] Connect the contact form to a HIPAA-compliant form service, or remove the "What's been going on?" field.
- [ ] Confirm office hours in `src/data/site.ts`.
- [ ] Larger original of Dr. Olsen's portrait (1000px+ wide).
- [ ] Build the remaining sitemap pages; add redirects for any old WordPress URLs that change.
- [ ] Privacy Policy, Notice of Privacy Practices and Accessibility pages.
