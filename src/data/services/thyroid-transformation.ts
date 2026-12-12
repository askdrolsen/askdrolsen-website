import type { Service } from './types';

// Fifth Conditions page, built like Chronic Pain. Facts from the current askdrolsen.com Thyroid
// Transformation page (fatigue, weight gain or weight-loss resistance, mood swings, anxiety or depression,
// bloating and constipation; "told your labs are normal"; a whole-person, root-cause approach) and
// Dr. Olsen's thyroid posts: "Restoring Thyroid Health Naturally" (symptoms incl. feeling cold, morning
// headaches, dry skin, thinning outer eyebrows; full thyroid panel: TSH, free and total T3/T4, reverse T3,
// TPO and thyroglobulin antibodies; thyroid hormone metabolism; immune system, blood sugar, gut, adrenals,
// brain function, anemia, chronic stress and cortisol), "Hashimoto's – The Cause of 90% of Low Thyroid"
// (autoimmunity, gut and gluten, antibody levels vary so testing may need repeating), "The Most Effective
// Treatments for Hashimoto's Disease" (gut first, diet, stress as a trigger, vitamins A and D, hidden
// infections; coordinated care with thyroid medication) and the Cranial Facial Release post (the thyroid
// takes its signal from the brain and pituitary). Left out: the posts' statistics (27 million, 90%) and
// "six patterns of thyroid dysfunction". No review is about the thyroid alone; Lauren B. names Hashimoto's
// (hero), and the reviews are about energy and testing, titled that way.
export const thyroidTransformation: Service = {
  slug: 'thyroid-transformation',
  name: 'Thyroid Transformation',
  section: 'Conditions',
  kind: 'condition',
  meta: {
    title: 'Thyroid & Hashimoto’s Care in Lake Forest, CA | OC Integrative Health',
    description:
      'Thyroid and Hashimoto’s care in Lake Forest, CA with Dr. Greg Olsen, D.C.: complete thyroid testing, then a root-cause plan for the fatigue, weight gain and brain fog of low thyroid.',
  },
  hero: {
    h1: 'Thyroid & Hashimoto’s Care in Lake Forest, CA',
    hook: 'Exhausted no matter how much you sleep, cold all the time, or gaining weight you can’t explain? Dr. Olsen looks past a single thyroid number to find why your thyroid is struggling, then treats the cause.',
    lede: 'Thyroid Transformation: a root-cause approach to low thyroid.',
    // Share image only (the hero shows Lauren B.'s review).
    image: {
      src: '/images/library/dr-olsen-consultation-desk.webp',
      alt: 'Dr. Greg Olsen listening to a patient during a consultation at OC Integrative Health in Lake Forest, CA',
      width: 600,
      height: 400,
    },
    facts: [
      { value: 'Root cause', label: 'Why your thyroid struggles' },
      { value: 'Full panel', label: 'Much more than TSH' },
      { value: 'Complex cases', label: 'When medication isn’t enough' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'I am 25 and have Lyme disease, Hashimoto’s, toxic mold exposure and plenty of other fun things… Dr. Olsen knew what tests to have me take and was able to diagnose me, figure out the root causes of my various issues… improved my energy and mental health, lost some weight',
      name: 'Lauren B.',
      source: 'Yelp review',
    },
  },
  signs: {
    title: 'Running on empty, no matter what you do?',
    intro: 'Low thyroid is easy to write off as stress or getting older. **It can leave you exhausted, foggy and frustrated with your own body.** You may have been told your labs are normal, or handed a pill that only helped a little. Does any of this sound familiar?',
    items: [
      'You sleep a full night and still wake up exhausted',
      'You’re cold when everyone around you is comfortable',
      'You eat well and exercise, but the scale won’t move',
      'Your hair is thinning and your skin stays dry',
      'You walk into a room and forget why you came in',
      'You take your thyroid pill every day and still feel off',
    ],
  },
  about: {
    eyebrow: 'How we help',
    title: 'Look past a single lab number',
    paragraphs: [
      'A standard thyroid check often looks at one number, TSH. But **most low thyroid is autoimmune (Hashimoto’s)**, where the immune system attacks the thyroid, and TSH alone won’t show it. How well your body uses thyroid hormone also depends on your gut, blood sugar, iron, stress hormones and even your brain.',
      'Dr. Olsen starts with a comprehensive consultation and exam, and may recommend additional testing, such as a complete thyroid panel with thyroid antibodies. With 30+ years in practice and extensive postgraduate training in functional medicine, **he treats why your thyroid is struggling, not just the number on your lab report.**',
    ],
    image: {
      src: '/images/library/dr-olsen-consultation-desk.webp',
      alt: 'Dr. Greg Olsen listening to a patient during a consultation at his desk',
      width: 600,
      height: 400,
    },
  },
  reviewsTitle: 'Patients who got their energy back.',
  reviews: [
    {
      quote: 'I also discussed with him the feeling that something is a little off and I get fatigued out of the blue and for no apparent reason. In the past whenever I’ve talked to my primary care doctors they just dismiss it… When I discussed this with Dr. Olsen he listened and suggested we do some blood work and a food sensitivity test.',
      name: 'Terri B.',
      source: 'Google review',
    },
    {
      quote: 'He has helped me with complete testing for hormones, gut health, toxic load, food sensitivities as well as blood sugar, insulin resistance and cholesterol… This has made a huge difference in my energy level and has almost completely removed the aches and pains from inflammation.',
      name: 'Elizabeth H.',
      source: 'Yelp review',
    },
    {
      quote: 'My wife visited with some health concerns regarding lack of energy. He was able to offer solutions with supplements, diet, therapies, and other means to have her feeling like her normal self again.',
      name: 'Scott M.',
      source: 'Google review',
    },
  ],
  // What keeps low thyroid going, by the Circle of Health; hormonal signaling first, one row each.
  circle: {
    eyebrow: 'What keeps low thyroid going',
    title: 'Six areas we check, not just your TSH',
    intro: 'Thyroid symptoms rarely have one cause. Dr. Olsen is an expert in all six areas of the Circle of Health, **so every piece that keeps your thyroid struggling gets treated.**',
    areas: [
      { title: 'Hormonal signaling', body: 'Your thyroid makes hormone, but your body has to activate it. Stress, blood sugar swings or low iron can turn it into an inactive form (reverse T3), so you feel low-thyroid even when TSH looks normal.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional medicine', href: '/functional-medicine/' }] },
      { title: 'Immune and inflammation', body: 'In Hashimoto’s, the immune system attacks the thyroid. We look for what’s driving it, such as food triggers, low vitamin D or a hidden infection.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional medicine', href: '/functional-medicine/' }] },
      { title: 'Gut health and toxic load', body: 'A leaky gut is often behind autoimmunity. Gluten and other foods your gut doesn’t tolerate keep the immune system on alert.', tools: [{ label: 'Functional nutrition', href: '/functional-nutrition/' }, { label: 'Food sensitivity testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Nervous system', body: 'Your thyroid takes its orders from your brain. When that signal is off, you can have thyroid symptoms, and low thyroid can also bring brain fog.', tools: [{ label: 'Functional neurology', href: '/functional-neurology/' }, { label: 'Cranial Facial Release', href: '/cranial-facial-release/' }] },
      { title: 'Emotions', body: 'Chronic stress raises cortisol, which slows thyroid hormone, and a stressful event is a common trigger for Hashimoto’s.', tools: [{ label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' }, { label: 'BrainTap', href: '/braintap-therapy/' }] },
      { title: 'Structural patterns', body: 'Low thyroid often shows up as muscle aches, cramps and stiffness. We treat those while we work on the cause.', tools: [{ label: 'Chiropractic care', href: '/chiropractor/' }, { label: 'PEMF', href: '/pemf/' }] },
    ],
  },
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Get your energy back',
    items: [
      { title: 'Wake up rested', body: 'The goal: energy that lasts through the day, not just until your morning coffee wears off.' },
      { title: 'A clearer head', body: 'Less brain fog, so you can focus and remember again.' },
      { title: 'A body that responds', body: 'When the cause is treated, your effort with food and exercise can start to pay off.' },
      { title: 'One doctor, one plan', body: 'No more bouncing between specialists. Dr. Olsen looks at all of it together.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Thyroid problems we see',
    intro: 'Especially when you’ve been told your labs are fine.',
    groups: [
      { title: 'Thyroid conditions', items: ['Hashimoto’s thyroiditis', 'Low thyroid (hypothyroidism)', 'Still having symptoms on thyroid medication', 'Thyroid symptoms with normal labs'] },
      { title: 'Symptoms', items: ['Fatigue', 'Weight gain or weight that won’t come off', 'Brain fog', 'Always feeling cold', 'Thinning hair and dry skin', 'Constipation', 'Low mood or anxiety'] },
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How thyroid care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your full health history, symptoms and an exam.' },
      { title: 'Testing, if needed', body: 'Such as a complete thyroid panel with antibodies, iron, vitamin D or blood sugar.' },
      { title: 'Treatment program', body: 'Diet, targeted nutrition, gut repair and stress support for your thyroid.' },
      { title: 'Re-test', body: 'Dr. Olsen re-tests as you go, so you can see what is improving.' },
    ],
  },
  offerQuote: {
    quote: 'With utmost compassion, he has given me hope and clarity with my overall health where other doctors in the past have failed me',
    name: 'M P.',
    source: 'Google review',
  },
  faqs: {
    title: 'Common questions about thyroid care',
    items: [
      { q: 'My labs are normal. Why do I still feel this way?', a: 'Many thyroid checks look only at TSH. A complete panel adds T3, T4, reverse T3 and thyroid antibodies, which can show Hashimoto’s or a problem using thyroid hormone. Antibody levels also rise and fall, so testing sometimes needs repeating to get the answer.' },
      { q: 'What is Hashimoto’s?', a: 'An autoimmune condition where the immune system attacks the thyroid. It is the most common cause of low thyroid in the U.S. Thyroid medication replaces hormone, but it doesn’t calm the immune attack, so Dr. Olsen looks at what is driving it.' },
      { q: 'Do I have to stop my thyroid medication?', a: 'No. Never stop or change a medication without talking to the doctor who prescribed it. Many patients stay on their medication while we work on the cause, and we can coordinate with your medical doctor.' },
      { q: 'Will I have to change my diet?', a: 'Usually, yes, for a while. Gluten and other foods are common triggers for the immune attack in Hashimoto’s. Testing shows which foods matter for you, so you aren’t guessing.' },
      { q: 'How long until I feel better?', a: 'It depends on what is driving your symptoms and how long you’ve had them. Think in months, not days. Dr. Olsen re-tests as you go, so you can see what is improving.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about your thyroid? We’ll tell you honestly if we can help.',
};
