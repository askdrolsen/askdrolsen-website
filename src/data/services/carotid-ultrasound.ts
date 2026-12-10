import type { Service } from './types';

// Content from the owner's "CIMT Testing Page for askdrolsen.com" draft (Claude Design project),
// fitted to the service template. Performed with VasoLabs.
export const carotidUltrasound: Service = {
  slug: 'carotid-ultrasound',
  name: 'Carotid Ultrasound',
  kind: 'test',
  meta: {
    title: 'Carotid Ultrasound in Lake Forest, CA | OC Integrative Health',
    description:
      'Painless 5–10 minute carotid ultrasound (CIMT) with VasoLabs in Lake Forest, CA. Dr. Greg Olsen, D.C. uses it to spot early plaque before symptoms start.',
  },
  hero: {
    h1: 'Carotid Ultrasound in Lake Forest, CA',
    hook: 'Family history, high cholesterol, or just want to know where you stand? See inside your arteries before symptoms start.',
    lede:
      'Carotid Intima Media Thickness (CIMT) testing is a painless ultrasound, performed with VasoLabs, that spots early plaque buildup. Dr. Olsen uses your results to build a prevention plan while it matters most.',
    // Diagram until a real photo of the scan exists (docs/photo-shot-list.md).
    image: {
      // Centre of the VasoLabs report graphic (both full carotid arteries), background tinted to --sky-50
      src: '/images/cimt-carotid-hero-sky.webp',
      alt: 'Diagram of both carotid arteries in the neck, showing the points a CIMT scan measures',
      width: 584,
      height: 436,
      ratio: '584 / 436',
    },
    facts: [
      { value: '5–10 min', label: 'For the complete scan' },
      { value: 'No fasting', label: 'Just wear comfortable clothing' },
      { value: 'Painless', label: 'No needles or radiation' },
      { value: 'Within days', label: 'Your report is ready to review' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is carotid intima media thickness testing?',
    paragraphs: [
      'A CIMT scan can show plaque building up in your arteries before it causes symptoms, so you can act while prevention matters most. It’s a painless, non-invasive ultrasound that measures the inner lining of your carotid arteries, the major blood vessels in your neck that supply blood to your brain.',
      'Thickening of that lining is one of the earliest signs of atherosclerosis (plaque buildup). CIMT testing helps identify those changes early, giving a clear picture of your cardiovascular disease risk.',
      'At OC Integrative Health, your results aren’t just a number on a page. Dr. Olsen uses them to guide a personalized prevention strategy — nutrition, lifestyle and targeted support — and to track your progress over time.',
    ],
    image: {
      src: '/images/cimt-scan-carotid-long-view.webp',
      alt: 'A real CIMT ultrasound image of a carotid artery, seen lengthwise',
      width: 680,
      height: 610,
      ratio: '680 / 610',
    },
    imageCaption: 'A real CIMT scan. The dark band is blood flowing through the carotid artery; the bright lines above and below it are the artery walls the test measures.',
    note: {
      title: 'Quick, precise and painless',
      body: 'The scan takes 5–10 minutes, with no needles, radiation or fasting. Specialized VasoLabs software measures your artery walls precisely and compares them with healthy standards for your age and gender.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How the test works',
    intro: 'Four simple steps from scan to answers. Quick, comfortable, and nothing to prepare for.',
    items: [
      { title: 'Ultrasound imaging', body: 'A technician applies gel and moves an ultrasound probe along your neck. High-frequency sound waves create detailed images of your carotid arteries.' },
      { title: 'Measurement', body: 'The thickness of the arterial wall is precisely measured using specialized software.' },
      { title: 'Comparison', body: 'Your results are compared to age- and gender-matched healthy standards.' },
      { title: 'Interpretation', body: 'Your report is ready within days, and Dr. Olsen reviews it with you. Increased thickness indicates higher cardiovascular risk and a need for prevention.' },
    ],
    figure: {
      src: '/images/cimt-report-sample.webp',
      alt: 'Sample CIMT report showing four sections of each carotid artery, right and left, each marked no plaque noted',
      width: 1154,
      height: 542,
      caption: 'A sample report: four sections of each carotid artery are checked, on both sides.',
    },
  },
  conditions: {
    eyebrow: 'Is it right for you?',
    title: 'When is CIMT testing recommended?',
    intro: 'If any of these apply to you, a quick scan can show where you stand.',
    groups: [
      {
        title: 'Risk factors',
        items: [
          'Family history of heart disease or stroke',
          'High cholesterol',
          'Diabetes or metabolic syndrome',
          'Smoking history or current smoking',
          'High blood pressure',
          'Obesity or sedentary lifestyle',
          'Over age 40',
        ],
      },
      {
        title: 'Also worth discussing with Dr. Olsen',
        items: ['Peripheral neuropathy', 'Cognitive decline', 'Fatigue or low energy', 'Stiffness'],
      },
    ],
    note: 'Not sure if you should be tested, or simply want peace of mind? Call or text the office.',
    disclaimer: 'Screening information only; not a diagnosis. Your doctor decides whether a CIMT scan is right for you.',
  },
  benefits: {
    eyebrow: 'Why get checked',
    title: '5 reasons to check the plaque in your arteries',
    intro: 'Plaque builds quietly for decades, often in people whose cholesterol numbers look fine. These are the five things it can lead to. Finding it early gives Dr. Olsen a baseline to build your prevention plan on and track over time.',
    items: [
      { title: 'Heart attack', body: 'Plaque in the carotid arteries often signals the same buildup in the arteries of your heart.' },
      { title: 'Stroke', body: 'Plaque can break loose and block blood flow to the brain.' },
      { title: 'TIA (mini-stroke)', body: 'Warning episodes that often come before a stroke.' },
      { title: 'Vascular dementia', body: 'Narrowed vessels can slowly starve the brain of blood.' },
      { title: 'Peripheral artery disease', body: 'The same plaque can narrow the arteries in your legs.' },
    ],
  },
  reviews: [
    {
      quote: 'He has helped me with complete testing for hormones, gut health, toxic load, food sensitivities as well as blood sugar, insulin resistance and cholesterol. He then designed a complete metabolic detox and supplement regime.',
      name: 'Elizabeth H.',
      source: 'Yelp review',
    },
    {
      quote: 'Great experience… enjoyed all the discussions and testing about health and dementia. Dr Olsen is very knowledgeable and helpful. I highly recommend him.',
      name: 'Rita B.',
      source: 'Google review',
    },
    {
      quote: 'I have been coming to him for over 13 years for various problems ranging from back pain, intestinal pain, heart issues, headaches… He continues to be up on all the latest cutting edge technologies.',
      name: 'Linda M.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'He is knowledgeable in so many different fields and he customizes each visit to you as a patient.',
    name: 'Sona K.',
    source: 'Yelp review',
  },
  related: {
    title: 'Often paired with carotid testing',
    items: [
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/', body: 'Lab work that looks for what is driving your health picture.' },
      { label: 'Functional Medicine', href: '/functional-medicine/', body: 'A whole-body approach to finding and addressing root causes.' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/', body: 'Food and supplement plans built around your results.' },
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/', body: 'A look at how your nervous system handles stress.' },
    ],
  },
  faqs: {
    title: 'Common questions about carotid ultrasound',
    items: [
      { q: 'What is CIMT testing?', a: 'Carotid Intima Media Thickness (CIMT) testing is a non-invasive ultrasound that measures the thickness of the inner lining of the carotid arteries in your neck. Thickening is an early sign of atherosclerosis (plaque buildup) and helps assess cardiovascular disease risk before symptoms develop.' },
      { q: 'How long does a CIMT test take?', a: 'The complete scan takes about 5 to 10 minutes.' },
      { q: 'Do I need to fast or prepare?', a: 'No fasting is required. Just wear comfortable clothing that leaves your neck easy to reach.' },
      { q: 'Does it hurt?', a: 'No. CIMT is completely non-invasive and painless — a technician simply applies gel and moves an ultrasound probe along your neck.' },
      { q: 'When will I get my results?', a: 'Your report is typically available within days. Dr. Olsen reviews it with you and uses it to build your personalized prevention plan.' },
      {
        q: 'How do I get tested, and is it covered by insurance?',
        a: 'Start with the $99 New Patient Consultation & Exam. Dr. Olsen reviews your history and tells you whether a CIMT scan makes sense for you. CIMT testing is not covered by insurance; our team will go over the cost with you before your appointment so there are no surprises.',
        html: 'Start with the $99 New Patient Consultation & Exam. Dr. Olsen reviews your history and tells you whether a CIMT scan makes sense for you. CIMT testing is not covered by insurance; our team will go over the cost with you before your appointment so there are no surprises. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about carotid testing? We’ll tell you honestly whether it makes sense for you.',
};
