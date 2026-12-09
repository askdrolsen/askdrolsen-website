// Home page content. The six systems come from Dr. Olsen's "Circle of Health"
// (public/images/library/circle-of-health-diagram.webp). Each links to the pages
// that work on it; links to pages not built yet resolve once those pages exist.
import type { Review } from '../components/Reviews.astro';

export type HealthSystem = {
  id: string;
  name: string; // label on the ring and the tab
  color: string; // ring node colour, sampled from the Circle of Health diagram
  summary: string;
  signs: string[]; // "Often shows up as"
  look: string; // how Dr. Olsen looks at it
  links: { label: string; href: string }[];
};

export const systems: HealthSystem[] = [
  {
    id: 'nervous-system',
    name: 'Nervous system',
    color: '#1667a3',
    summary: 'Your brain and nerves coordinate everything else: balance, focus, pain signals, digestion, sleep. When one part of the brain is under-firing, the effects can show up far from the head.',
    signs: ['Dizziness or poor balance', 'Brain fog or slower thinking', 'Numbness, tingling or burning', 'Lingering concussion symptoms'],
    look: 'A functional neurology exam of eye movements, balance, coordination and reflexes, plus objective tests when they help.',
    links: [
      { label: 'Functional Neurology', href: '/functional-neurology/' },
      { label: 'Concussion', href: '/concussion-care/' },
      { label: 'Vertigo & Dizziness', href: '/vertigo-dizziness/' },
      { label: 'Peripheral Neuropathy', href: '/peripheral-neuropathy/' },
    ],
  },
  {
    id: 'hormones',
    name: 'Hormones',
    color: '#3f4fa6',
    summary: 'Thyroid, adrenal and blood-sugar signals set your energy, temperature, weight and mood. Standard labs can come back “normal” while the pattern still isn’t working.',
    signs: ['Fatigue that sleep doesn’t fix', 'Weight that won’t move', 'Feeling cold, hair or skin changes', 'Energy crashes during the day'],
    look: 'A full history and, when your case calls for it, lab testing read against functional ranges, not only disease cut-offs.',
    links: [
      { label: 'Thyroid Transformation', href: '/thyroid-transformation/' },
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/' },
      { label: 'Functional Medicine', href: '/functional-medicine/' },
    ],
  },
  {
    id: 'immune',
    name: 'Immune & inflammation',
    color: '#5b3b98',
    summary: 'Inflammation is how the body protects and repairs itself. When it doesn’t switch off, it can drive pain, autoimmune flares and slow healing.',
    signs: ['Aches that move around', 'Autoimmune flares', 'Injuries that heal slowly', 'Getting sick often'],
    look: 'Looking for what keeps the immune system on alert, such as food reactions, gut problems, infections or toxins, so the plan targets the trigger.',
    links: [
      { label: 'Functional Medicine', href: '/functional-medicine/' },
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/' },
      { label: 'Laser Therapy', href: '/laser-therapy/' },
    ],
  },
  {
    id: 'emotions',
    name: 'Emotions & stress',
    color: '#702878',
    summary: 'Years of stress can leave the nervous system stuck on high alert or worn down. That shows up in the body as tension, poor sleep and slow recovery.',
    signs: ['Wired but tired', 'Trouble switching off at night', 'Tension in the neck and shoulders', 'Anxiety or low mood'],
    look: 'The Stress Response Evaluation measures how your nervous system handles a mild stress and how well it recovers.',
    links: [
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' },
      { label: 'Biofeedback / Neurofeedback', href: '/neurofeedback-biofeedback/' },
      { label: 'Brain Tap Therapy', href: '/braintap-therapy/' },
    ],
  },
  {
    id: 'structure',
    name: 'Structure',
    color: '#1f8a86',
    summary: 'Spine, joints, muscles and fascia. Old injuries and the way your body compensates for them can keep pain going long after the original problem.',
    signs: ['Back or neck pain', 'An old injury that never fully healed', 'Stiffness and poor posture', 'Headaches that start in the neck'],
    look: 'A hands-on exam with applied kinesiology muscle testing to find which areas are compensating and which are the source.',
    links: [
      { label: 'Chiropractic Care', href: '/chiropractor/' },
      { label: 'Chronic Pain', href: '/chronic-pain/' },
      { label: 'Shockwave Therapy', href: '/shockwave-therapy/' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/' },
    ],
  },
  {
    id: 'gut',
    name: 'Gut & toxic load',
    color: '#1c7894',
    summary: 'Digestion decides what your body can absorb and what it has to fight. Food sensitivities and toxic exposures add to the load every other system carries.',
    signs: ['Bloating, reflux or irregularity', 'Reactions to foods', 'Skin flares', 'Feeling worse after meals'],
    look: 'Diet and exposure history, and gut or sensitivity testing when it helps, turned into a nutrition plan you can follow.',
    links: [
      { label: 'Functional Nutrition', href: '/functional-nutrition/' },
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/' },
    ],
  },
];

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

export const homeOfferQuote: Review = {
  quote: 'Dr. Olsen really listens to you and figures out how to treat your specific problem.',
  name: 'Sherry S.',
  source: 'Google review',
};
