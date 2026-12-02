# askdrolsen.com

The new website for OC Integrative Health (Dr. Greg Olsen, D.C., Lake Forest, CA).

- **Built with:** [Astro](https://astro.build), a static site generator.
- **Hosting (planned):** Cloudflare Pages, deployed automatically from this repository.
- **Design system:** "askdrolsen.com Website" (https://claude.ai/artifact/TD79yHuGNn3Wh5mQ8WPveo). Its tokens live in `src/styles/tokens.css`.

## Where things are

| Path | What |
| --- | --- |
| `src/data/site.ts` | Phone, address, hours, booking link and the full menu (sitemap). Change practice details here once. |
| `src/styles/tokens.css` | Colors, fonts, spacing and sizes from the design system. |
| `src/styles/global.css` | Shared styles: sections, headings, buttons. |
| `src/components/` | Header (desktop dropdowns and mobile menu), Footer, and the phone call bar. |
| `src/layouts/Base.astro` | The page shell every page uses. |
| `src/pages/` | One folder per page. `our-approach/index.astro` becomes `/our-approach/`. |
| `public/images/` | Logo and photos. |

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/our-approach/.

## Cloudflare Pages settings (when ready)

- Build command: `npm run build`
- Output directory: `dist`

## Before launch

- [ ] Connect the contact form to a HIPAA-compliant form service, or remove the "What's been going on?" field.
- [ ] Confirm office hours in `src/data/site.ts`.
- [ ] Larger original of Dr. Olsen's portrait (1000px+ wide).
- [ ] Build the remaining sitemap pages; add redirects for any old WordPress URLs that change.
- [ ] Privacy Policy, Notice of Privacy Practices and Accessibility pages.
