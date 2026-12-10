import type { Service } from './types';

// Content from the owner's "Power of Testing" page design and the "Organic Acids Test (OAT)
// – Website Page" doc (claude.ai artifacts Q5PJ8gHknsunebmG1xfac9 and 88seSiiNbjCdADQbzhy54p).
// Benefit first, as on the other service pages; the OAT is the featured test.
export const rootCauseLabTesting: Service = {
  slug: 'root-cause-lab-testing',
  name: 'Root Cause Lab Testing',
  kind: 'test',
  lead: 'benefits',
  meta: {
    title: 'Root Cause Lab Testing in Lake Forest, CA | OC Integrative Health',
    description:
      'Functional lab testing in Lake Forest, CA with Dr. Greg Olsen, D.C., including the Organic Acids Test, to find what is behind your symptoms and guide a personalized plan.',
  },
  hero: {
    h1: 'Root Cause Lab Testing in Lake Forest, CA',
    hook: 'Told your tests are “normal,” but you still don’t feel well? The right testing can show what’s really going on.',
    lede:
      'Dr. Olsen chooses the tests that fit your case, such as the Organic Acids Test, and reads them alongside your history and exam to guide one personalized plan.',
    image: {
      src: '/images/library/dr-olsen-consultation-desk.webp',
      alt: 'Dr. Greg Olsen, D.C. talking with a patient at his desk at OC Integrative Health in Lake Forest, CA',
      width: 600,
      height: 400,
    },
    facts: [
      { value: 'Collect at home', label: 'Kit with step-by-step instructions' },
      { value: '76 markers', label: 'From one Organic Acids Test' },
      { value: '5–10 days', label: 'Typical OAT turnaround (business days)' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is root cause lab testing?',
    paragraphs: [
      'Root cause lab testing gives Dr. Olsen objective information about what’s happening inside your body, so your care targets the cause instead of guessing from symptoms. Would you rather guess, or test?',
      'Two people can have very similar symptoms but completely different underlying factors behind them. Testing can reveal patterns that may otherwise be overlooked, in areas such as hormones and thyroid, gut health, nutrient status, inflammation and the brain.',
      'Testing isn’t about ordering every test available. Dr. Olsen chooses the right information to answer the right questions, then uses it alongside your history, symptoms and exam to guide your care.',
    ],
    note: {
      title: 'Featured: the Organic Acids Test',
      body: '76 markers from one urine sample, collected at home: gut and microbial balance, energy production, brain chemistry, nutrient status, detoxification and toxic exposure.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How testing works',
    items: [
      { title: 'Choose the right tests', body: 'It starts with the $99 New Patient Consultation & Exam. Dr. Olsen reviews your history and symptoms and recommends only the tests that will answer your questions.' },
      { title: 'Collect at home', body: 'You get a kit with step-by-step instructions, and we go over any food, supplement or medication guidance first. Collecting a urine sample takes just a few minutes.' },
      { title: 'Ship it back', body: 'Use the prepaid packaging in the kit. Organic Acids Test results usually come back within 5–10 business days.' },
      { title: 'Review with Dr. Olsen', body: 'He goes through your results in the context of your history and exam, and explains what they mean for your care plan.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it can help',
    title: 'When testing can help',
    intro: 'Dr. Olsen may recommend testing if you’re dealing with complex or long-standing health concerns that haven’t been explained by standard testing, such as:',
    items: [
      'Chronic fatigue or low energy',
      'Digestive problems',
      'Mood changes, brain fog or trouble focusing',
      'Hormone or thyroid concerns',
      'Suspected nutrient deficiencies',
      'Possible mold or environmental exposures',
      'Symptoms that involve more than one body system',
      '“Normal” results, but you still don’t feel well',
    ],
    note: 'Not sure whether testing makes sense for you? Call or text the office.',
  },
  benefits: {
    eyebrow: 'Why test',
    title: 'What testing can help you with',
    items: [
      { title: 'Stop guessing', body: 'Objective information to weigh alongside how you feel, instead of assumptions.' },
      { title: 'Find what “normal” results miss', body: 'Patterns in areas like gut health, nutrients and energy production that standard tests may overlook.' },
      { title: 'A plan that fits you', body: 'Your results guide your care, so it fits your body rather than a one-size-fits-all approach.' },
    ],
  },
  reviews: [
    {
      quote: 'His holistic/natural approach and thorough testing dealt with core issues in my gut and immune system, whereas previous care only addressed symptoms through pharmaceuticals (causing more problems).',
      name: 'Ray C.',
      source: 'Google review',
    },
    {
      quote: 'He has helped me with complete testing for hormones, gut health, toxic load, food sensitivities as well as blood sugar, insulin resistance and cholesterol. He then designed a complete metabolic detox and supplement regime.',
      name: 'Elizabeth H.',
      source: 'Yelp review',
    },
    {
      quote: 'I made the mistake of self-diagnosing symptoms… With the proper knowledge from various tests, Dr. Olsen is treating my whole body.',
      name: 'JJ',
      initials: 'JJ',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Personal, in depth and very upfront/friendly! Begins with general overview and develops detailed answers as the tests point the way.',
    name: 'Peter M.',
    source: 'Yelp review',
  },
  related: {
    title: 'Often paired with testing',
    items: [
      { label: 'Functional Medicine', href: '/functional-medicine/', body: 'A whole-body approach to finding and addressing root causes.' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/', body: 'Food and supplement plans built on your results.' },
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/', body: 'Measures how your nervous system handles stress and recovers.' },
      { label: 'Carotid Ultrasound', href: '/carotid-ultrasound/', body: 'A painless scan for early plaque in your arteries.' },
    ],
  },
  faqs: {
    title: 'Common questions about lab testing',
    items: [
      { q: 'What can testing look at?', a: 'Depending on your needs, testing may give insight into hormones and thyroid function, nutritional status and nutrient deficiencies, metabolic health, digestive and gut health, inflammation, food and environmental factors, brain and cognitive function, stress and nervous system function, and body composition and overall health markers.' },
      { q: 'What is the Organic Acids Test?', a: 'The Organic Acids Test (OAT), from Mosaic Diagnostics, measures 76 markers from a single urine sample. Organic acids are byproducts your body makes as it turns food into energy, processes nutrients, makes brain chemicals and clears out waste. Results are organized into six areas: gut and microbial balance, energy production, brain chemistry, nutrient status, detoxification and toxic exposure.' },
      { q: 'Do I need to stop any medications or supplements?', a: 'We go over any food, supplement or medication guidance before you collect your sample. Please don’t stop any prescribed medication without talking to your provider first.' },
      { q: 'How long do results take?', a: 'For the Organic Acids Test, results usually come back within 5–10 business days. Then Dr. Olsen reviews them with you.' },
      { q: 'Is it a diagnosis?', a: 'No. Functional tests like the OAT give insight into how your body is working and help guide a personalized plan. They don’t diagnose disease on their own, and your results are always interpreted alongside your full clinical picture.' },
      { q: 'How do I get started?', a: 'Start with the $99 New Patient Consultation & Exam, a comprehensive evaluation. Dr. Olsen reviews your history and symptoms and tells you which tests, if any, make sense for you.' },
    ],
  },
  contactTitle: 'Wondering which tests are right for you? We’ll tell you honestly.',
};
