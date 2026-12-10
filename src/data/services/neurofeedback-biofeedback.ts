import type { Service } from './types';

// Facts from the current askdrolsen.com Neurofeedback & Biofeedback page: surface sensors on the scalp
// that only read brain waves (no current), feedback (the current page says a movie) when the brain produces the target
// pattern, Dr. Olsen a certified neurofeedback technician, its condition list, "several studies show
// neurofeedback can help with ADHD symptoms". Left out from the other site draft: "permanent" results,
// "highly effective for ADHD", "20 to 40 sessions" (unconfirmed), and the brain-wave jargon.
export const neurofeedback: Service = {
  slug: 'neurofeedback-biofeedback',
  name: 'Neurofeedback & Biofeedback',
  meta: {
    title: 'Neurofeedback & Biofeedback in Lake Forest, CA | OC Integrative Health',
    description:
      'Drug-free neurofeedback and biofeedback in Lake Forest, CA with Dr. Greg Olsen, D.C., certified in neurofeedback, for focus, anxiety, sleep and recovery after concussion.',
  },
  hero: {
    h1: 'Neurofeedback & Biofeedback in Lake Forest, CA',
    hook: 'Trouble focusing, anxious, or not sleeping well? Neurofeedback helps your brain learn calmer, more focused patterns, without medication.',
    lede:
      'Neurofeedback is brain training. Painless sensors read your brain waves, and on-screen or audio feedback rewards your brain when it hits the pattern you are training toward, so it gradually learns to settle into it. Dr. Olsen makes it one part of a single, coordinated plan with the rest of your care.',
    image: {
      src: '/images/library/biofeedback-neurofeedback-session.webp',
      alt: 'Dr. Greg Olsen guiding a patient through a biofeedback session at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 959,
      ratio: '1200 / 959', // uncropped
    },
    facts: [
      { value: 'Drug-free', label: 'Nothing to take' },
      { value: 'Nothing sent in', label: 'Sensors only listen' },
      { value: 'Kids & adults', label: 'Painless and relaxing' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is neurofeedback?',
    paragraphs: [
      'Neurofeedback is a gentle, drug-free way to help your brain work better, and many patients use it to feel calmer, focus more easily and sleep better. Much like exercise trains your body, neurofeedback trains your brain to regulate itself.',
      'Painless sensors on your scalp read your brain waves and show them on a screen. They only listen: no electrical current goes into your body. As you train, feedback such as a video or sound plays smoothly when your brain produces the target pattern and pauses when it drifts away. Your brain likes the reward, and over many sessions it learns to settle into that pattern on its own.',
      'Biofeedback uses the same idea with your body’s signals, such as heart rate variability (HRV), breathing and muscle tension, to help you shift out of stress. Dr. Olsen is certified in neurofeedback and combines it with functional neurology, nutrition and chiropractic care.',
    ],
    video: {
      youtubeId: 'k_kF7BRukbo',
      title: 'Heart Rate Variability Explained: Your Body’s Stress Signal',
      thumbnail: { src: '/images/video-hrv-explained.webp', width: 640, height: 360 },
    },
    note: {
      title: 'Painless, and nothing goes in',
      body: 'The sensors only read your brain’s own signals while you sit back and relax. Nothing is ever sent into the body.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How neurofeedback works',
    items: [
      { title: 'We find the real source', body: 'Your first visit is the $99 New Patient Consultation & Exam. Dr. Olsen looks at your history and symptoms, and may suggest a Stress Response Evaluation to measure how your brain and nervous system respond to stress.' },
      { title: 'Painless sensors', body: 'Small sensors are placed on your scalp. They read your brain waves and show them on the screen. Nothing is sent into the body.' },
      { title: 'Train with feedback', body: 'Feedback, such as a video or sound, plays when your brain produces the target pattern and pauses when it drifts, so your brain learns from the reward.' },
      { title: 'Each session builds on the last', body: 'Like learning any skill, it takes repetition. Dr. Olsen tracks your progress and adjusts the training as you go.' },
    ],
    figure: {
      src: '/images/neurofeedback-sensor-placement.webp',
      alt: 'A patient smiling as small neurofeedback sensors are placed on her scalp',
      width: 1200,
      height: 900,
      caption: 'Sensors are placed on the scalp. They only read brain waves; nothing is sent into the body.',
      maxWidth: 560,
      phoneOnly: true, // owner (Dec 10): awkward under the four steps on desktop; on phones it sits naturally after the list
    },
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Who we use neurofeedback with',
    intro: 'For children and adults, most often alongside the rest of their care.',
    items: [
      'ADHD and trouble focusing',
      'Anxiety',
      'Depression',
      'Trouble sleeping',
      'Concussion and brain injury',
      'PTSD',
      'OCD',
      'Memory problems',
      'Learning difficulties',
      'Behavioral and emotional issues',
      'Chronic pain and fibromyalgia',
    ],
    note: 'Not sure whether neurofeedback is a fit for you or your child? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why neurofeedback',
    title: 'Why patients choose neurofeedback',
    items: [
      { title: 'No medication', body: 'A drug-free option for focus, mood and sleep. Nothing to take.' },
      { title: 'Your brain does the learning', body: 'It trains your brain’s own ability to regulate itself, rather than covering symptoms.' },
      { title: 'Easy for kids and adults', body: 'Painless and non-invasive: just sit back and watch.' },
      { title: 'Part of a whole-person plan', body: 'Combined with functional neurology, nutrition and chiropractic care.' },
    ],
  },
  reviews: [
    {
      quote: 'I feel so much calmer after getting treatment for my ADHD. Definitely recommend.',
      name: 'Linda A.',
      source: 'Google review',
    },
    {
      quote: 'I have seen over 10 doctors for my balance disorder, vestibular migraine and deregulated nervous system (anxiety & panic attacks) and I can honestly say Dr. Olsen was the first doctor who took his time hearing my concerns.',
      name: 'Maria B.',
      source: 'Yelp review',
    },
    {
      quote: 'I walked in with back pain, depression, high blood pressure, migraines and was not sleeping… Let me just say this man saved my life mentally and physically.',
      name: 'Shanda W.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Dr. Olsen takes his time explaining things and creates a plan of action with every visit. This level of care is top tier.',
    name: 'Maria B.',
    source: 'Yelp review',
  },
  related: {
    title: 'Often paired with neurofeedback',
    items: [
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/', body: 'Measures how your nervous system handles and recovers from stress.' },
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'Targeted exercises that help the brain and nervous system work better.' },
      { label: 'Brain Tap Therapy', href: '/braintap-therapy/', body: 'Guided light and sound sessions for deep relaxation.' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/', body: 'Food and supplements that support a calmer, clearer brain.' },
    ],
  },
  faqs: {
    title: 'Common questions about neurofeedback',
    items: [
      { q: 'Does neurofeedback put electricity into my brain?', a: 'No. The sensors only read the signals your brain already makes, much like an ECG records your heartbeat. Nothing is sent into your body.' },
      { q: 'What does a session feel like?', a: 'Relaxing. Sensors are placed on your scalp, and you sit back while the feedback does its work. Most people find it easy and relaxing.' },
      { q: 'Is it safe for children?', a: 'Yes. It is painless, non-invasive and drug-free, which is why many parents choose it. Dr. Olsen will talk with you about whether it fits your child.' },
      { q: 'Does it help with ADHD?', a: 'Several studies show neurofeedback can help with ADHD symptoms such as attention and focus. Results vary from person to person, and Dr. Olsen will tell you honestly whether he thinks it can help in your case.' },
      { q: 'How many sessions will I need?', a: 'Neurofeedback is training, so it takes a series of sessions for the brain to learn. The number depends on your goals and how you respond. Dr. Olsen will recommend a plan after your evaluation and track your progress along the way.' },
      { q: 'What is the difference between neurofeedback and biofeedback?', a: 'Neurofeedback trains brain-wave patterns. Biofeedback trains body signals such as heart rate variability, breathing and muscle tension. Both use real-time feedback to help you learn to regulate yourself.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Neurofeedback sessions are separate, and coverage varies. Our team will walk you through exact costs before you begin, so there are no surprises. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Neurofeedback sessions are separate, and coverage varies. Our team will walk you through exact costs before you begin, so there are no surprises. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about neurofeedback? We’ll tell you honestly if it’s right for you.',
};
