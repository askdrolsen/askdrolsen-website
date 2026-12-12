import type { FaqItem } from '../../components/Faq.astro';
import type { Review } from '../../components/Reviews.astro';
import type { Step, StepsFigure } from '../../components/Steps.astro';

/** `position`: CSS object-position for the 3:2 crop, e.g. '50% 0%' to keep a face in frame. */
export type Img = { src: string; alt: string; width: number; height: number; position?: string; ratio?: string; whole?: boolean }; // whole: never crop (diagrams), even on phones
// `ratio`: CSS aspect-ratio instead of the default 3:2 crop, e.g. '4 / 5' for a portrait photo.

/** Everything one Service / Therapy page needs. One file per service. */
export type Service = {
  slug: string; // URL, e.g. 'shockwave-therapy' -> /shockwave-therapy/
  name: string; // short name for breadcrumbs and menus
  section?: string; // menu section for the breadcrumb, default 'Services' (e.g. 'Integrative Care')
  meta: { title: string; description: string };
  kind?: 'therapy' | 'test' | 'condition'; // structured data: MedicalTherapy (default), DiagnosticProcedure, or MedicalCondition (Conditions pages)
  lead?: 'benefits' | 'conditions'; // which section comes right after the reviews (default benefits)
  hero: {
    h1: string;
    hook: string; // one bold line under the headline
    lede: string; // not shown (owner, Dec 11: the hero is headline + hook only); kept as source copy
    image: Img;
    facts: { value: string; label: string }[]; // up to 4 quick facts
    feature?: Review & { label?: string }; // a standout review shown in the hero instead of the photo (the photo then goes to `about.image`)
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image?: Img;
    imageCaption?: string; // small caption under the side column, e.g. explaining a scan image
    sideCenter?: boolean; // center the side column vertically beside long copy (Pelvic Floor), instead of top-aligned
    video?: { youtubeId?: string; src?: string; title: string; caption?: string; thumbnail?: { src: string; width: number; height: number; playY?: string } }; // shown in the side column instead of an image; `youtubeId` for YouTube, or `src` for a self-hosted MP4 in public/videos/
    note?: { title: string; body: string }; // "a gentle, honest expectation"
    compare?: { left: { label: string; question: string; body: string }; right: { label: string; question: string; body: string }; analogy?: string }; // "in plain words" side-by-side under the section
  };
  signs?: { eyebrow?: string; title: string; intro?: string; items: string[]; note?: string }; // "Does this sound like you?" checklist right after the hero
  // Conditions pages: what keeps the condition going, organized by the Circle of Health (CircleFactors.astro), right after the reviews.
  circle?: { eyebrow: string; title: string; intro?: string; areas: { title: string; body?: string; tools?: { label: string; href?: string }[]; parts?: { title: string; body: string; tools?: { label: string; href?: string }[] }[] }[] };
  reviewed?: string; // ISO date Dr. Olsen last reviewed this page ("Medically reviewed by" line and markup); defaults to the site-wide date in ServicePage.astro
  signsAfterAbout?: boolean; // put the checklist after "What it is" instead (Chiropractic: the why-Dr.-Olsen section leads)
  steps: { eyebrow: string; title: string; intro?: string; items: Step[]; figure?: StepsFigure };
  // Either one list (`items`) or titled lists side by side (`groups`, e.g. risk factors and symptoms).
  conditions: { eyebrow: string; title: string; intro: string; items?: string[]; groups?: { title: string; items: string[] }[]; note?: string; disclaimer?: string };
  benefits?: { eyebrow: string; title: string; intro?: string; items: { title: string; body: string }[] };
  testMenu?: { eyebrow: string; title: string; intro?: string; items: { title: string; body: string }[]; note?: string }; // optional grid of test areas, after the benefits (or right after the reviews when there are none)
  reviews: Review[]; // more than three become a carousel with arrows
  reviewsTitle?: string; // reviews heading for this page (default "When someone finally looks at the whole picture.")
  offerQuote?: Review; // one short review shown in the $99 band
  related?: { eyebrow?: string; title: string; items: { label: string; href: string; body: string }[] }; // eyebrow defaults to "Integrative care"
  faqs: { title: string; items: FaqItem[] };
  contactTitle: string;
};
