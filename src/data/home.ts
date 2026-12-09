// Home page content (copy drafted with landing-page-copy from repo facts, Dec 9 2026).
import type { Review } from '../components/Reviews.astro';

export const homeReviews: Review[] = [
  {
    quote: 'For over 7 years, I have been on quite a medical journey… Dr. Olsen is the only medical professional to get a complete picture and build a proactive, individualised treatment plan.',
    name: 'O S.',
    source: 'Google review',
  },
  {
    quote: 'Dr. Olsen has been able to find things that were brushed off or not considered by other doctors that had helped to improve my health.',
    name: 'Dejah B.',
    source: 'Google review',
  },
  {
    quote: 'What sets them apart is their holistic approach, focusing on identifying and addressing the root causes of symptoms rather than simply managing them.',
    name: 'Anastasia N.',
    source: 'Google review',
  },
];

export const homeSteps = [
  { title: 'Tell your whole story', body: 'A thorough history: what you feel, what you’ve tried, and what has been ruled out. Nothing gets dismissed.' },
  { title: 'Get a full evaluation', body: 'An exam that draws on functional medicine, functional neurology, chiropractic and applied kinesiology, focused on the systems relevant to your case. Lab testing only where it will change the plan.' },
  { title: 'Leave with one plan', body: 'Care layered in the order your body can absorb, and adjusted as you improve.' },
];

export const homeReasons = [
  { title: 'Nothing gets lost between referrals.', body: 'One doctor holds your full history, so you never start over.' },
  { title: 'Connections get seen.', body: 'Pain tied to inflammation, fatigue tied to hormones, dizziness tied to the nervous system.' },
  { title: 'One person responsible for the whole.', body: 'Including whether it’s working.' },
];

export const homeOfferQuote: Review = {
  quote: 'Dr. Olsen really listens to you and figures out how to treat your specific problem.',
  name: 'Sherry S.',
  source: 'Google review',
};
