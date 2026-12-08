import type { FaqItem } from '../../components/Faq.astro';
import type { Review } from '../../components/Reviews.astro';
import type { Step } from '../../components/Steps.astro';

/** `position`: CSS object-position for the 3:2 crop, e.g. '50% 0%' to keep a face in frame. */
export type Img = { src: string; alt: string; width: number; height: number; position?: string; ratio?: string; mobilePosition?: string };
// `ratio`: CSS aspect-ratio instead of the default 3:2 crop, e.g. '4 / 5' for a portrait photo.
// `mobilePosition`: where a portrait hero photo is cropped to a square on phones, e.g. '50% 60%'.

/** Everything one Service / Therapy page needs. One file per service. */
export type Service = {
  slug: string; // URL, e.g. 'shockwave-therapy' -> /shockwave-therapy/
  name: string; // short name for breadcrumbs and menus
  meta: { title: string; description: string };
  hero: {
    h1: string;
    hook: string; // one bold line under the headline
    lede: string;
    image: Img;
    facts: { value: string; label: string }[]; // up to 4 quick facts
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image?: Img;
    note?: { title: string; body: string }; // "a gentle, honest expectation"
  };
  steps: { eyebrow: string; title: string; intro?: string; items: Step[] };
  conditions: { eyebrow: string; title: string; intro: string; items: string[]; note?: string };
  benefits: { eyebrow: string; title: string; intro?: string; items: { title: string; body: string }[] };
  reviews: Review[];
  related: { title: string; items: { label: string; href: string; body: string }[] };
  faqs: { title: string; items: FaqItem[] };
  contactTitle: string;
};
