import type { Service } from './types';

// Facts from the current askdrolsen.com BrainTap page: a headset with a visor that pairs light and
// sound to guide the brain into deep relaxation (the relaxation response), guided audio sessions, used
// with chiropractic and other therapies, patients relax in a comfortable chair. Left out from the
// other site draft: "ear meridians", "equivalent to 3-4 hours of sleep", "drastically improving
// treatment retention", "6-to-12 sessions" and the 20-minute length (unconfirmed).
export const braintap: Service = {
  slug: 'braintap-therapy',
  name: 'BrainTap Therapy',
  meta: {
    title: 'BrainTap Therapy in Lake Forest, CA | OC Integrative Health',
    description:
      'BrainTap light and sound relaxation sessions in Lake Forest, CA at OC Integrative Health with Dr. Greg Olsen, D.C. Drug-free help for stress, sleep and focus.',
  },
  hero: {
    h1: 'BrainTap Therapy in Lake Forest, CA',
    hook: 'Stressed, wired or running on empty? BrainTap helps your brain and body shift out of fight-or-flight, so you leave calmer, clearer and recharged.',
    lede:
      'BrainTap is a headset that pairs gentle light and sound with a guided audio session to lead you into deep relaxation. Dr. Olsen uses it on its own and alongside your other care, because a calm nervous system heals better.',
    image: {
      src: '/images/laser-therapy-head-red-light.webp',
      alt: 'A patient relaxing in a BrainTap headset during a session at OC Integrative Health in Lake Forest, CA',
      width: 494,
      height: 468,
      ratio: '494 / 468', // uncropped; same photo as the Laser Therapy hero (BrainTap during laser)
    },
    facts: [
      { value: 'Drug-free', label: 'Nothing to take' },
      { value: 'Effortless', label: 'Just lie back and listen' },
      { value: 'Light & sound', label: 'Headset, visor and guided audio' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is BrainTap?',
    paragraphs: [
      'BrainTap is an easy, drug-free way to **calm a stressed nervous system**, and many patients say they leave feeling rested, clearer and more relaxed. You simply lie back with a headset on, close your eyes and listen.',
      'When you are stuck in fight-or-flight, your body stays tense, sleep suffers and it is harder to heal. BrainTap combines soft light pulses through the visor with layered sound and a guided audio session. Together they help your brain slow down and **settle into deep relaxation**, what is known as the relaxation response.',
      'Think of it as **a very effective power nap**. Dr. Olsen uses BrainTap on its own for stress, sleep and focus, and alongside chiropractic care and other therapies, so your body is relaxed and ready to respond.',
    ],
    image: {
      src: '/images/braintap-headset-session.webp',
      alt: 'A patient relaxing with eyes closed in a BrainTap headset and visor',
      width: 787,
      height: 531,
      ratio: '787 / 531', // uncropped
    },
    note: {
      title: 'All you do is relax',
      body: 'Headset on, eyes closed, and the light and sound do the rest. Many patients drift into a deeply restful state.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How a session works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit sets your goals: stress, sleep or focus.' },
      { title: 'Get comfortable', body: 'Relax in a comfortable chair or on a table.' },
      { title: 'Headset and visor on', body: 'Close your eyes and listen as gentle light and sound guide you.' },
      { title: 'Leave recharged', body: 'Most people feel calm and clear right afterward.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Who we use BrainTap with',
    intro: 'For anyone whose nervous system is stuck in overdrive, often alongside the rest of their care.',
    items: [
      'Stress and overwhelm',
      'Anxiety and racing thoughts',
      'Trouble sleeping',
      'Brain fog and poor focus',
      'Burnout and fatigue',
      'Tension that won’t let go',
      'Recovery after concussion',
      'Busy professionals and athletes',
    ],
    note: 'Not sure whether BrainTap is a fit for you? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why BrainTap',
    title: 'Why patients love BrainTap',
    items: [
      { title: 'Calm, fast', body: 'Shifts you out of fight-or-flight without medication.' },
      { title: 'Rest that restores', body: 'Like a power nap that leaves you clearer, not groggy.' },
      { title: 'Nothing to learn', body: 'No meditation skills needed: lie back and listen.' },
      { title: 'Helps your other care', body: 'A relaxed body responds better to adjustments and therapy.' },
    ],
  },
  reviews: [
    {
      quote: 'If you want to find a way to relieve stress and anxiety, as well as aches and pains that you have been “living with” for awhile, I HIGHLY recommend you call and get in for a consultation!!',
      name: 'Erin S.',
      source: 'Google review',
    },
    {
      quote: 'Feeling stressed, overwhelmed go to Dr. Olsen, BrainTap is another tool he uses and it’s so soothing.',
      name: 'Mascha V.',
      source: 'Yelp review',
    },
    {
      quote: 'Dr. Olsen has fixed what ails me with chiropractic care, Kinesiology, diet (still working on this one), and stress management.',
      name: 'Terri R.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'He has a very calming nature, kind demeanor and is educated in many areas to help keep you healthy.',
    name: 'Airma L.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with BrainTap',
    items: [
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/', body: 'Measures how your nervous system handles and recovers from stress.' },
      { label: 'Neurofeedback & Biofeedback', href: '/neurofeedback-biofeedback/', body: 'Brain training that helps you settle into calmer, focused patterns.' },
      { label: 'PEMF Therapy', href: '/pemf/', body: 'Gentle magnetic pulses that support recovery while you relax.' },
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics so your body can heal.' },
    ],
  },
  faqs: {
    title: 'Common questions about BrainTap',
    items: [
      { q: 'What does a session feel like?', a: 'Deeply relaxing. You lie back with the headset on and your eyes closed while soft light pulses and layered sound guide you. Many people say it feels like a great nap.' },
      { q: 'Do I need to know how to meditate?', a: 'No. BrainTap does the guiding for you. All you do is get comfortable and listen.' },
      { q: 'What if I am sensitive to light?', a: 'The light is gentle and comes through the visor while your eyes are closed. Let us know if you are sensitive, and we will talk through whether BrainTap is a good fit, especially if you have a history of seizures.' },
      { q: 'How does it help my other care?', a: 'When your nervous system is stuck in fight-or-flight, your muscles stay tight and it is harder to heal. A relaxed body is more ready for adjustments and other therapies, which is why Dr. Olsen often pairs them.' },
      { q: 'How many sessions will I need?', a: 'Many patients feel calmer after the first session. How often you use it depends on your goals; Dr. Olsen will recommend a plan that fits.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. BrainTap sessions are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. BrainTap sessions are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about BrainTap? We’ll tell you honestly if it’s right for you.',
};
