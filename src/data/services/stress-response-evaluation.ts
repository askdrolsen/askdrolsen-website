import type { Service } from './types';

// Content from the owner's "Stress Response Evaluation – Website Page" doc, fitted to the
// service template. Facts not in the doc (session length, cost, how it is booked) are left out.
export const stressResponseEvaluation: Service = {
  slug: 'stress-response-evaluation',
  name: 'Stress Response Evaluation',
  kind: 'test',
  meta: {
    title: 'Stress Response Evaluation in Lake Forest, CA | OC Integrative Health',
    description:
      'A painless Stress Response Evaluation in Lake Forest, CA. Dr. Greg Olsen, D.C. measures seven areas of brain and nervous system function under stress and in recovery.',
  },
  hero: {
    h1: 'Stress Response Evaluation in Lake Forest, CA',
    hook: 'Wired but tired, or can’t switch off? See how your brain and nervous system handle stress, and how well they recover.',
    lede:
      'The Stress Response Evaluation takes objective measurements of seven areas of brain and nervous system function, during a mild stress challenge and during recovery. Dr. Olsen uses them so your care plan fits the way your body works.',
    image: {
      src: '/images/stress-response-evaluation-session.webp',
      alt: 'Dr. Greg Olsen reviewing a patient’s readings on a tablet during a Stress Response Evaluation at OC Integrative Health in Lake Forest, CA',
      width: 884,
      height: 573,
    },
    facts: [
      { value: '7 measurements', label: 'Brain and nervous system' },
      { value: 'Stress + recovery', label: 'Both are measured' },
      { value: 'Reviewed with you', label: 'Dr. Olsen explains your results' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is a Stress Response Evaluation?',
    paragraphs: [
      'Think about what should happen to your heart rate, breathing and muscle tension if a fire alarm went off right now. Then think about what should happen as you lie down for a nap. Ideally, your nervous system ramps up to meet the stress, then settles back down so you can rest and recover.',
      'For many people, it doesn’t work that smoothly. Years of dealing with stress can leave the nervous system stuck in “fight or flight” mode, or stuck in a low, under-responsive state. At OC Integrative Health, the Stress Response Evaluation helps Dr. Olsen see how your system is actually responding, so your care plan fits the way your body works.',
    ],
    video: {
      youtubeId: 'yfNNUbFUQAA',
      title: 'The Stress Response Evaluation in action, with Dr. Olsen',
      thumbnail: { src: '/images/video-stress-response-evaluation.webp', width: 640, height: 424 }, // the video's own YouTube thumbnail, letterbox removed
    },
    note: {
      title: 'What this evaluation is and isn’t',
      body: 'The Stress Response Evaluation measures how your nervous system responds to stress and recovers from it. It doesn’t diagnose a disease on its own. Dr. Olsen interprets your results alongside your history, exam and other findings to build a plan that fits you.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How it works',
    items: [
      { title: 'Get set up', body: 'Painless sensors are placed on your head, hands and shoulders. There are no needles.' },
      { title: 'Rest, then a stress challenge', body: 'We record your baseline, then take you through a brief, mild stress task while the sensors measure how your body responds.' },
      { title: 'Recovery', body: 'We keep recording as you relax, to see how well your system settles back down.' },
      { title: 'Review with Dr. Olsen', body: 'He’ll go over your results with you, explain where your nervous system may be getting stuck, and use that to guide your care plan.' },
    ],
    figure: {
      src: '/images/stress-response-evaluation-sensors.webp',
      alt: 'Dr. Greg Olsen seated and relaxed, wearing the evaluation’s sensors, with the monitor in front of him',
      width: 600,
      height: 600,
      caption: 'Set up for the evaluation: painless sensors, no needles.',
      maxWidth: 420,
    },
  },
  conditions: {
    eyebrow: 'Who may benefit',
    title: 'Who it can help',
    intro:
      'When the body stays in “defense mode” for a long time, it keeps releasing stress hormones like cortisol and adrenaline. These are helpful in a short-term crisis, but over time they can take a toll on the brain and body. Dr. Olsen may recommend this evaluation if you’re dealing with:',
    items: [
      'Ongoing stress, anxiety, or feeling “wired but tired”',
      'Poor sleep',
      'Memory or focus problems',
      'Balance problems',
      'Shortness of breath or shallow breathing',
      'Getting sick often',
      'Muscle weakness or chronic muscle tension',
    ],
    note: 'Not sure whether it fits? Call or text the office.',
  },
  // On test pages this "why" slot comes right after the reviews: here it lists what is measured.
  benefits: {
    eyebrow: 'What it measures',
    title: 'What the evaluation looks at',
    intro: 'Objective measurements of seven areas of brain and nervous system function, both during a stress challenge and during recovery.',
    items: [
      { title: 'Brain wave patterns (EEG)', body: 'How your brain’s electrical activity shifts under stress and at rest.' },
      { title: 'Heart rate variability', body: 'How flexibly your nervous system adapts and recovers.' },
      { title: 'Heart rate', body: 'How strongly your heart responds to stress.' },
      { title: 'Breathing rate', body: 'Whether your breathing speeds up and settles back down.' },
      { title: 'Hand temperature', body: 'Changes in blood flow tied to your stress response.' },
      { title: 'Skin conductance', body: 'Small changes in sweat activity that reflect arousal.' },
      { title: 'Shoulder muscle tension (sEMG)', body: 'How much tension your upper trapezius muscles hold.' },
    ],
  },
  reviews: [
    {
      quote: 'I have seen over 10 doctors for my balance disorder, vestibular migraine and deregulated nervous system (anxiety & panic attacks) and I can honestly say Dr. Olsen was the first doctor who took his time hearing my concerns.',
      name: 'Maria B.',
      source: 'Yelp review',
    },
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
  ],
  offerQuote: {
    quote: 'Dr. Olsen has fixed what ails me with chiropractic care, Kinesiology, diet (still working on this one), and stress management.',
    name: 'Terri R.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with this evaluation',
    items: [
      { label: 'Biofeedback / Neurofeedback', href: '/neurofeedback-biofeedback/', body: 'Training that helps the brain and nervous system self-regulate.' },
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'Care aimed at how the brain and nervous system are working.' },
      { label: 'Brain Tap Therapy', href: '/braintap-therapy/', body: 'A guided light-and-sound session many patients find calming.' },
      { label: 'Functional Medicine', href: '/functional-medicine/', body: 'A whole-body approach to finding and addressing root causes.' },
    ],
  },
  faqs: {
    title: 'Common questions about the Stress Response Evaluation',
    items: [
      { q: 'Does it hurt?', a: 'No. Painless sensors are placed on your head, hands and shoulders. There are no needles.' },
      { q: 'What happens during the evaluation?', a: 'We record your baseline at rest, take you through a brief, mild stress task while the sensors measure how your body responds, and keep recording as you relax to see how well your system settles back down. Then Dr. Olsen goes over your results with you.' },
      { q: 'What does it measure?', a: 'Seven areas of brain and nervous system function: brain wave patterns (EEG), heart rate variability, heart rate, breathing rate, hand temperature, skin conductance and shoulder muscle tension (sEMG), both during the stress challenge and during recovery.' },
      { q: 'Is it a diagnosis?', a: 'No. It measures how your nervous system responds to stress and recovers from it, and doesn’t diagnose a disease on its own. Dr. Olsen interprets your results alongside your history, exam and other findings to build a plan that fits you.' },
      { q: 'How do I get started?', a: 'Start with the $99 New Patient Consultation & Exam, a comprehensive evaluation. Dr. Olsen reviews your history and tells you whether the Stress Response Evaluation makes sense for you.' },
    ],
  },
  contactTitle: 'Wondering whether this evaluation is right for you? We’ll tell you honestly.',
};
