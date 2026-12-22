// Home page content (copy drafted with landing-page-copy from repo facts, Dec 9 2026).
import type { Review } from '../components/Reviews.astro';

// The small text under the Home heading. One sentence, shared by the live Home and every Home concept, so it is changed once here.
// Who it is for, then what is different here; the disciplines and "one doctor, one plan" are told just below the hero.
export const homeLede =
  'When answers have been hard to find, you deserve a doctor who listens, sees the whole picture and builds a plan around you.';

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
  // Owner, Dec 14: add a few of the strongest reviews (verbatim; ellipses only).
  {
    quote: 'Dr. Olsen is the only doctor that I have seen that has understood things about the body that other physicians don’t have a clue about… He is knowledgeable, personable and he gets results.',
    name: 'Doug C.',
    source: 'Google review',
  },
  {
    quote: 'I have seen over 10 doctors for my balance disorder, vestibular migraine and deregulated nervous system (anxiety & panic attacks) and I can honestly say Dr. Olsen was the first doctor who took his time hearing my concerns.',
    name: 'Maria B.',
    source: 'Yelp review',
  },
  {
    quote: 'Dr. Olsen was very thorough in his evaluation and took the time to find out what the root of the problem was. He’s the first doctor to give me an answer to what has been causing me pain!!',
    name: 'Ashley H.',
    source: 'Google review',
  },
];

// Same steps as New Patient Experience (owner's wording, Dec 14).
export const homeSteps = [
  { title: 'Comprehensive consultation and exam', body: 'About 30 minutes with Dr. Olsen: a thorough history of your symptoms, what you’ve tried, and then a physical exam when appropriate.' },
  { title: 'Your Report of Findings', body: 'At your second visit, also included, Dr. Olsen explains what he found and what he recommends, including any testing.' },
  { title: 'Start feeling better', body: 'Treatment begins, and Dr. Olsen adjusts it as you improve.' },
];

// Owner, Dec 14: about healing, not the "one doctor instead of many specialists" idea (patients have no context for it).
export const homeReasons = [
  { title: 'You’re heard.', body: 'A thorough history and exam. Nothing gets dismissed.' },
  { title: 'He looks for the cause.', body: 'Pain tied to inflammation, fatigue tied to hormones, dizziness tied to the nervous system.' },
  { title: 'Care that helps you heal.', body: 'Planned around you, and adjusted as you improve.' },
]

export const homeOfferQuote: Review = {
  quote: 'Dr. Olsen really listens to you and figures out how to treat your specific problem.',
  name: 'Sherry S.',
  source: 'Google review',
};
