import type { Service } from './types';

// Third Conditions page, built like Chronic Pain. Facts from the current askdrolsen.com Concussion Care
// page (the brain moves inside the skull; stress chemicals and toxins such as pesticides or mold also
// inflame the brain; evaluation: history, functional neurology exam, RightEye, balance tracking, CNS Vital
// Signs, lab work; treatment: functional neurology exercises, sensory integration, PEMF, laser, diet,
// supplements) and Dr. Olsen's concussion podcast and post (a concussion is a mild traumatic brain injury,
// even without loss of consciousness; abnormal eye movements and cerebellum findings are the most
// consistent; cranial nerve exam; sway/balance test; transcranial laser, PEMF, nutrition for neural
// inflammation; "virtually every time there is a concussion, there is always a neck injury"). Cranial
// Facial Release lists concussion among its conditions. Left out: the brain-derived neurotrophic factor
// blood test and concussion grading (detail), and "when you shake it, you break it" (too alarming).
export const concussionCare: Service = {
  slug: 'concussion-care',
  name: 'Concussion',
  section: 'Conditions',
  kind: 'condition',
  meta: {
    title: 'Concussion Care in Lake Forest, CA | OC Integrative Health',
    description:
      'Concussion and post-concussion care in Lake Forest, CA with Dr. Greg Olsen, D.C.: eye, balance and brain testing to find what the injury changed, then drug-free care to help your brain recover.',
  },
  hero: {
    h1: 'Concussion Care in Lake Forest, CA',
    hook: 'Headaches, brain fog or dizziness that hang on long after a concussion? Dr. Olsen pinpoints which parts of your brain were affected, then helps them recover.',
    lede: 'Functional neurology for concussions that are slow to heal.',
    // Share image only (the hero shows Brenda G.'s review).
    image: {
      src: '/images/dr-olsen-head-treatment.webp',
      alt: 'Dr. Greg Olsen gently treating a patient’s head and face at OC Integrative Health in Lake Forest, CA',
      width: 960,
      height: 521,
    },
    facts: [
      { value: 'Measured', label: 'Eye, balance and brain testing' },
      { value: 'Drug-free', label: 'Laser, PEMF, nutrition, exercises' },
      { value: 'Complex cases', label: 'When recovery has stalled' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'Originally we suffered injuries from a car accident, both physical and brain functioning. Within months my daughter was able to drastically increase the time and need between appointments because Dr. Olsen decreased recovery time.',
      name: 'Brenda G.',
      source: 'Google review',
    },
  },
  signs: {
    title: 'Still not yourself since the hit?',
    intro: 'A concussion doesn’t show on the outside, so people expect you to bounce back. **It can leave you foggy, frustrated and feeling like a different person.** You may have been told to rest and wait it out. Does any of this sound familiar?',
    items: [
      'You lose your train of thought mid-sentence',
      'Reading or screens bring on a headache',
      'Bright lights and busy rooms wear you out',
      'You feel off balance or foggy since the injury',
      'You’re more irritable or anxious than you used to be',
      'Months later, rest still hasn’t fixed it',
    ],
  },
  about: {
    eyebrow: 'How we help',
    title: 'Find out what the injury changed',
    paragraphs: [
      'A concussion is a brain injury, even if you never lost consciousness. Your brain is soft and moves inside your skull, so a hit or a sudden jolt can change how it works. **That change often doesn’t show on a scan, but it shows up in how your eyes move, how you balance and how you think.**',
      'Dr. Olsen measures those things directly, and checks your neck too, because almost every concussion comes with a neck injury. With 30+ years in practice and extensive postgraduate training in functional neurology, **he knows how to help a brain that has been slow to recover.**',
    ],
    image: {
      src: '/images/dr-olsen-head-treatment.webp',
      alt: 'Dr. Greg Olsen gently treating a patient’s head and face at OC Integrative Health',
      width: 960,
      height: 521,
    },
  },
  reviewsTitle: 'Help, even years after the injury.',
  reviews: [
    {
      quote: 'Dr. Olsen tried to narrow down my problems and did several (quite frankly, alarming) neurological and motor skills tests… as I attempted to explain the unexplainable problem of brain fog and breathing issues. I played football for over a decade and took some blows to the head.',
      name: 'Joel M.',
      source: 'Google review',
    },
    {
      quote: '34 years ago I had a high impact football injury that outwardly appeared as a deviated septum but severely altered my general health. I went to specialist with no answer… Thanks to Dr. Olsen I was able to clearly discovering that my vagal nerve (cranial x nerve) had been affected by my injury as a teenager.',
      name: 'Thomas M.',
      source: 'Google review',
    },
    {
      quote: 'From Brain injuries, to shoulders, to back, to legs, Dr. Oslen has helped me recover my entire body and keep me performing in peak condition.',
      name: 'Khali B.',
      source: 'Google review',
    },
  ],
  // What keeps concussion symptoms going, by the Circle of Health; nervous system first.
  circle: {
    eyebrow: 'What keeps symptoms going',
    title: 'Six areas we check, not just your brain scan',
    intro: 'A concussion affects more than one system. Dr. Olsen is an expert in all six areas of the Circle of Health, **so every piece that keeps your symptoms going gets treated.**',
    areas: [
      {
        title: 'Nervous system',
        body: 'The injury can leave parts of your brain under-performing. Pinpointing which ones guides the whole plan.',
        parts: [
          { title: 'Eye movements and cranial nerves', body: 'The most consistent signs after a concussion, and a big cause of headaches, fog and screen trouble.', tools: [{ label: 'Functional neurology', href: '/functional-neurology/' }, { label: 'Eye-movement exercises', href: '/brain-based-therapy/' }] },
          { title: 'Balance and coordination (cerebellum)', body: 'Your brain’s balance center, often thrown off by a hit.', tools: [{ label: 'Brain-based therapy', href: '/brain-based-therapy/' }, { label: 'Balance training', href: '/functional-neurology/' }] },
          { title: 'Focus, memory and mood', body: 'Thinking can feel slow, and your brain can stay stuck on high alert.', tools: [{ label: 'Neurofeedback', href: '/neurofeedback-biofeedback/' }, { label: 'Transcranial laser', href: '/laser-therapy/' }, { label: 'PEMF', href: '/pemf/' }] },
        ],
      },
      { title: 'Structural patterns', body: 'A hit hard enough to cause a concussion almost always strains the neck, and the head and face can be knocked out of line too.', tools: [{ label: 'Chiropractic care', href: '/chiropractor/' }, { label: 'Cranial Facial Release', href: '/cranial-facial-release/' }] },
      { title: 'Immune and inflammation', body: 'Inflammation in the brain after an injury can slow healing.', tools: [{ label: 'Anti-inflammatory nutrition', href: '/functional-nutrition/' }, { label: 'Lab testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Gut health and toxic load', body: 'Toxins such as mold or pesticides inflame the brain and can stall recovery.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional nutrition', href: '/functional-nutrition/' }] },
      { title: 'Hormonal signaling', body: 'The chemicals your body makes under stress also wear on the brain, and poor sleep slows healing.', tools: [{ label: 'Functional medicine', href: '/functional-medicine/' }, { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' }] },
      { title: 'Emotions', body: 'Anxiety, irritability and low mood are common after a concussion, and they make symptoms louder.', tools: [{ label: 'BrainTap', href: '/braintap-therapy/' }, { label: 'Neurofeedback', href: '/neurofeedback-biofeedback/' }] },
    ],
  },
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Feel like yourself again',
    items: [
      { title: 'Think clearly', body: 'Less fog, so you can focus at work or school and keep up with a conversation.' },
      { title: 'Fewer headaches', body: 'Treating your brain and your neck together aims at what keeps them coming.' },
      { title: 'Back to your life', body: 'Screens, driving, exercise and busy places, without paying for it afterward.' },
      { title: 'One doctor, one plan', body: 'No more bouncing between specialists. Dr. Olsen looks at all of it together.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Concussion problems we see',
    intro: 'Especially when recovery has stalled.',
    groups: [
      { title: 'After an injury', items: ['Recent concussion', 'Post-concussion syndrome', 'Mild traumatic brain injury', 'Whiplash with head symptoms', 'Old or repeated head injuries'] },
      { title: 'Symptoms that linger', items: ['Headaches', 'Brain fog and memory problems', 'Dizziness and balance problems', 'Light and noise sensitivity', 'Sleep and mood changes'] },
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How concussion care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your history, then a neurological and cranial nerve exam.' },
      { title: 'Testing, if needed', body: 'Such as RightEye, balance testing, a cognitive assessment or lab work.' },
      { title: 'Treatment program', body: 'Targeted exercises and therapies for the areas that were affected.' },
      { title: 'Re-check', body: 'Dr. Olsen re-tests as you go, so you can see what is improving.' },
    ],
  },
  offerQuote: {
    quote: 'After seeing many types of doctors over the years, this is the first one where I know for sure I’m in the right place.',
    name: 'Lauren B.',
    source: 'Yelp review',
  },
  faqs: {
    title: 'Common questions about concussions',
    items: [
      { q: 'When should I go to the emergency room?', a: 'Call 911 or go to the ER right after a head injury if you have a headache that gets worse, repeated vomiting, a seizure, slurred speech, weakness or numbness, growing confusion, one pupil larger than the other, or you lost consciousness. Those can be signs of bleeding or more serious injury, which has to be ruled out first.' },
      { q: 'It’s been months, or years. Is it too late?', a: 'Many of our patients come long after their injury, and the brain can still improve. Dr. Olsen’s exam shows which areas are under-performing now, and he will tell you honestly whether he thinks he can help.' },
      { q: 'Why do you check my neck?', a: 'The force needed to cause a concussion is far greater than the force that injures the neck, so a concussion almost always comes with a neck injury. Some lingering headaches and dizziness come from the neck, so it is treated as part of the plan.' },
      { q: 'My scans were clear. Can you still help?', a: 'Often, yes. Scans look for bleeding or structural damage. Dr. Olsen measures how your brain is working, through eye movements, balance and thinking, which is where concussion problems usually show.' },
      { q: 'How long does recovery take?', a: 'It varies a lot with how hard the injury was and how long ago it happened. Dr. Olsen re-tests as you go, so you can see what is improving.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about a concussion? We’ll tell you honestly if we can help.',
};
