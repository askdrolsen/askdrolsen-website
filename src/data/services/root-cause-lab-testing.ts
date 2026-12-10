import type { Service } from './types';

// Content from the owner's "Power of Testing" page design and the "Organic Acids Test (OAT)
// – Website Page" doc (claude.ai artifacts Q5PJ8gHknsunebmG1xfac9 and 88seSiiNbjCdADQbzhy54p).
// Benefit first. Covers the full testing suite (areas based on the Vibrant Wellness menu the
// owner pointed to, Dec 10 2026); the OAT is one test among many, not the focus. Labs are out of pocket.
export const rootCauseLabTesting: Service = {
  slug: 'root-cause-lab-testing',
  name: 'Root Cause Lab Testing',
  kind: 'test',
  lead: 'benefits',
  meta: {
    title: 'Root Cause Lab Testing in Lake Forest, CA | OC Integrative Health',
    description:
      'Comprehensive functional lab testing in Lake Forest, CA with Dr. Greg Olsen, D.C.: gut, hormones, toxins, nutrients, food sensitivities and more, to find what is behind your symptoms.',
  },
  hero: {
    h1: 'Root Cause Lab Testing in Lake Forest, CA',
    hook: 'Told your tests are “normal,” but you still don’t feel well? The right testing can show what’s really going on.',
    lede:
      'Dr. Olsen chooses from a comprehensive suite of functional lab tests, from gut and hormones to toxins and nutrients, and reads them alongside your history and exam to guide one personalized plan.',
    image: {
      src: '/images/lab-testing-hero.svg',
      alt: 'Illustration of a lab results panel covering gut health, hormones, heart and metabolic health, nutrients, toxins and mold, food sensitivities, immune and brain health',
      width: 640,
      height: 520,
      ratio: '640 / 520',
    },
    facts: [
      { value: '12 test areas', label: 'From gut health to genetics' },
      { value: 'Blood or at-home', label: 'Collection options' },
      { value: '2–3 weeks', label: 'Typical time to results' },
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
      title: '“Would you rather guess or test?”',
      body: 'Dr. Olsen’s question for every patient. Testing gives objective information to weigh alongside your history, symptoms, lifestyle and goals.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How testing works',
    items: [
      { title: 'Choose the right tests', body: 'It starts with the $99 New Patient Consultation & Exam. Dr. Olsen reviews your history and symptoms and recommends only the tests that will answer your questions.' },
      { title: 'Collect your sample', body: 'Depending on the test, that’s a quick blood draw or an at-home kit with step-by-step instructions. We go over any food, supplement or medication guidance first.' },
      { title: 'Send it to the lab', body: 'Kits come with a return label. Results typically come back in 2–3 weeks.' },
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
  testMenu: {
    eyebrow: 'Our testing',
    title: 'What we can test',
    intro: 'A comprehensive suite of functional lab tests. Dr. Olsen recommends only the ones your case calls for.',
    items: [
      { title: 'Gut health', body: 'Microbiome balance, pathogens, inflammation, digestion and gut permeability.' },
      { title: 'Hormones', body: 'Hormone levels and how your body processes and clears them.' },
      { title: 'Heart and metabolic', body: 'Inflammatory, metabolic, lipid and genetic drivers of heart disease.' },
      { title: 'Food sensitivities', body: 'Foods that may be adding to digestive strain, inflammation or other symptoms.' },
      { title: 'Toxins and mold', body: 'Heavy metals, mold toxins, industrial chemicals and PFAS, plus your detox capacity.' },
      { title: 'Nutrients', body: 'Vitamins, minerals, amino acids and fatty acids, and how well your body uses them.' },
      { title: 'Cellular health and energy', body: 'Mitochondria, oxidative stress, detox and neurotransmitter patterns behind energy and mood.' },
      { title: 'Immune and autoimmune', body: 'Autoantibodies across the body’s systems, organized in one report.' },
      { title: 'Brain and nerves', body: 'Immune reactivity to brain and nerve tissue behind complex neurological symptoms.' },
      { title: 'Hidden infections', body: 'Tick-borne and other hidden infections that can drive persistent, unexplained symptoms.' },
      { title: 'Genetics', body: 'Inherited tendencies in clotting, detox, heart risk, nutrient metabolism and immunity.' },
      { title: 'Whole-body baseline', body: 'Core metabolic, heart, hormone, immune and genetic markers in one view.' },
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
      { q: 'Which tests will I need?', a: 'That depends on your symptoms, history and goals. Testing isn’t about ordering every test available: at your $99 New Patient Consultation & Exam, Dr. Olsen recommends only the tests that will answer your questions and change your plan.' },
      { q: 'How are samples collected?', a: 'It depends on the test: some need a quick blood draw, and others use an at-home kit with step-by-step instructions and a return label.' },
      { q: 'How long do results take?', a: 'Results typically come back in 2–3 weeks. Then Dr. Olsen reviews them with you.' },
      { q: 'Is lab testing covered by insurance?', a: 'No, lab testing is out of pocket. Dr. Olsen recommends only the tests your case calls for, and our team walks you through costs before anything is ordered.' },
      { q: 'Do I need to stop any medications or supplements?', a: 'We go over any food, supplement or medication guidance before you collect your sample. Please don’t stop any prescribed medication without talking to your provider first.' },
      { q: 'Is it a diagnosis?', a: 'No. Functional tests give insight into how your body is working and help guide a personalized plan. They don’t diagnose disease on their own, and your results are always interpreted alongside your full clinical picture.' },
      { q: 'How do I get started?', a: 'Start with the $99 New Patient Consultation & Exam, a comprehensive evaluation. Dr. Olsen reviews your history and symptoms and tells you which tests, if any, make sense for you.' },
    ],
  },
  contactTitle: 'Wondering which tests are right for you? We’ll tell you honestly.',
};
