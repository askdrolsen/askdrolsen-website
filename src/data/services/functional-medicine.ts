import type { Service } from './types';

// Facts from the current askdrolsen.com Integrative Health page (now /functional-medicine/): look for
// the "why" behind symptoms instead of only treating them; a systems approach; a comprehensive exam,
// full health-history review and testing if needed; a plan built on nutrition, activity, stress,
// toxic exposures, supplements; patient and doctor work together; Dr. Olsen spends extensive time;
// natural therapies that avoid surgery or medication where possible. Same plain-words layout as
// Functional Neurology (owner, Dec 11). Complex-case positioning (owner, Dec 11).
export const functionalMedicine: Service = {
  slug: 'functional-medicine',
  name: 'Functional Medicine',
  section: 'Integrative Care',
  meta: {
    title: 'Functional Medicine in Lake Forest, CA | OC Integrative Health',
    description:
      'Functional medicine in Lake Forest, CA with Dr. Greg Olsen, D.C.: find the root cause of fatigue, gut problems, hormone and thyroid issues, brain fog and inflammation, then a natural plan to fix it.',
  },
  hero: {
    h1: 'Functional Medicine in Lake Forest, CA',
    hook: 'Tired, foggy, bloated or just not yourself, and told it’s “normal”? Functional medicine finds why it’s happening, then builds a natural plan to get you feeling like yourself again.',
    lede: 'Functional medicine looks for the root cause of your symptoms across the whole body.',
    image: {
      src: '/images/dr-olsen-patient-consultation.webp',
      alt: 'Dr. Greg Olsen talking with a patient at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 675,
      ratio: '16 / 9',
    },
    facts: [
      { value: 'Complex cases', label: 'When other care hasn’t found answers' },
      { value: 'Whole body', label: 'Gut, hormones, energy and more' },
      { value: 'Time to listen', label: 'Unhurried visits with Dr. Olsen' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'Whenever I’ve talked to my primary care doctors they just dismiss it… When I discussed this with Dr. Olsen he listened and suggested we do some blood work and a food sensitivity test. Amazing! Turns out I have some food sensitivities and a few deficiencies that were causing my random fatigue. With diet changes and the right supplements I have been feeling balanced and better than ever.',
      name: 'Terri B.',
      source: 'Google review',
    },
  },
  signsAfterAbout: true,
  signs: {
    eyebrow: 'Is this you?',
    title: 'Does this sound familiar?',
    items: [
      'You’re tired all the time, even after a full night’s sleep',
      'Bloating, reflux or other gut problems are part of daily life',
      'Brain fog makes it hard to think clearly',
      'Your weight won’t budge, no matter what you try',
      'Hormone or thyroid symptoms, even with “normal” labs',
      'Food seems to make you feel worse, but you’re not sure which',
      'You live with an autoimmune condition or ongoing inflammation',
      'You’ve seen specialist after specialist without real answers',
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'Functional medicine, in plain words',
    paragraphs: [
      'Functional medicine asks one simple question: why? Instead of matching a symptom to a medication, **it looks for what is driving your symptoms**, across your whole body.',
      '**Your body works as one system.** A gut problem can show up as fatigue, brain fog or joint pain. Hormones, blood sugar, nutrients, stress and toxins all affect each other.',
      'Many of Dr. Olsen’s patients arrive after **years of being told their labs are “normal.”** With 30+ years in practice and extensive postgraduate training in functional medicine, he spends real time on your history, reviews the tests you’ve already had, examines you, and orders new testing only when it will answer a question.',
      'Then he **builds a plan to fix the cause**: nutrition, targeted supplements, lifestyle and stress changes, and other natural therapies, so your body can heal and stay well.',
    ],
    image: {
      src: '/images/library/circle-of-health-diagram.webp',
      alt: 'The Circle of Health: the nervous system, hormonal signaling, immune and inflammation, emotions, structural patterns, and gut health and toxic load, all connected',
      width: 600,
      height: 600,
      ratio: '1 / 1',
      whole: true, // a diagram: never crop it on phones
    },
    compare: {
      left: { label: 'A typical short visit', question: 'Which treatment fits this symptom?', body: 'Usually a quick appointment focused on naming the problem and treating the symptom.' },
      right: { label: 'Functional medicine', question: 'Why is this happening in your body?', body: 'A longer look at your history, your lifestyle and, when needed, your labs, to find and fix what is driving your symptoms.' },
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How functional medicine works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your full history, symptoms and an exam.' },
      { title: 'Testing, if needed', body: 'Only the tests that will answer your questions.' },
      { title: 'Treatment program', body: 'A plan built for you: nutrition, supplements and lifestyle changes.' },
      { title: 'Re-check', body: 'Dr. Olsen tracks your progress and adjusts the plan as you heal.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we see with functional medicine',
    intro: 'Most often for long-standing symptoms that haven’t found an answer elsewhere.',
    groups: [
      { title: 'Energy and mood', items: ['Fatigue and low energy', 'Brain fog', 'Anxiety and stress', 'Poor sleep'] },
      { title: 'Gut and food', items: ['Bloating and digestive problems', 'Leaky gut', 'Food sensitivities', 'Acid reflux'] },
      { title: 'Hormones and metabolism', items: ['Thyroid problems', 'Blood sugar problems', 'Hormone imbalance', 'Weight that won’t budge'] },
      { title: 'Immune and inflammation', items: ['Autoimmune conditions', 'Chronic inflammation', 'Allergies', 'Toxin and mold exposure'] },
    ],
    note: 'Not sure whether functional medicine is a fit for you? Call or text the office and we will tell you straight.',
  },
  reviewsTitle: 'Patients who’d looked everywhere else first.',
  reviews: [
    {
      quote: 'Doctor Olsen is the only doctor out of several that has been able to verify the gist of the issues I was having… Thanks to Dr. Olsen, I didn’t have to go on a handful of medications as a specialist had proposed… I can’t thank Dr. Olsen enough for giving me my life back.',
      name: 'Tara G.',
      source: 'Google review',
    },
    {
      quote: 'We figured out that I had leaky gut… All of that explained my exhaustion, foggy brain, anxiety attacks, and generally not feeling like myself… My brain fog is all gone now. I generally have much more energy.',
      name: 'Ambika S.',
      source: 'Google review',
    },
    {
      quote: 'He found food sensitivities that were causing inflammation in my body that were adding to the pain. What a difference! He keeps me healthy through supplements my body needs instead of medications that patch the problem.',
      name: 'Catherine C.',
      source: 'Google review',
    },
    {
      quote: 'With utmost compassion, he has given me hope and clarity with my overall health where other doctors in the past have failed me, and helped me make sense of the past by spending extensive time reviewing prior labs/testing.',
      name: 'M P.',
      source: 'Google review',
    },
    {
      quote: 'Working with Dr. Olsen has been life-changing for me… With the proper knowledge from various tests, Dr. Olsen is treating my whole body, and it is healing itself.',
      name: 'Jj J.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Dr. Olsen takes the time answer all of my many questions during appointments and even after.',
    name: 'Ambika S.',
    source: 'Google review',
  },
  related: {
    title: 'Often part of functional medicine',
    items: [
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/', body: 'The tests that show what is really going on inside.' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/', body: 'Food and supplements matched to what your body needs.' },
      { label: 'Thyroid Transformation', href: '/thyroid-transformation/', body: 'A root-cause plan for thyroid symptoms.' },
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'Helps your brain and nervous system work better.' },
    ],
  },
  faqs: {
    title: 'Common questions about functional medicine',
    items: [
      { q: 'How is this different from my regular doctor?', a: 'Regular care is often built around diagnosing a disease and treating its symptoms, usually in a short visit. Functional medicine spends more time looking for why the symptoms are happening, across the whole body, and treats that cause, mostly with nutrition, supplements and lifestyle changes. The two can work side by side.' },
      { q: 'I’ve been told my labs are normal. Can you still help?', a: 'Often, yes. Standard ranges are built to catch disease, so you can feel unwell and still test “normal.” Bring your past results; Dr. Olsen will review them, look at how your body’s systems affect each other, and tell you honestly whether he can help.' },
      { q: 'Will I need lab tests?', a: 'Only if they will answer a real question. Dr. Olsen recommends the tests that fit your case and goes through the results with you. See our Root Cause Lab Testing page for the kinds of testing we offer.', html: 'Only if they will answer a real question. Dr. Olsen recommends the tests that fit your case and goes through the results with you. See our <a href="/root-cause-lab-testing/">Root Cause Lab Testing</a> page for the kinds of testing we offer.' },
      { q: 'Will I have to stop my medications?', a: 'Never stop or change a medication without talking to the doctor who prescribed it. Functional medicine works alongside your other care.' },
      { q: 'How long until I feel better?', a: 'It depends on what is driving your symptoms and how long they have been there. Many patients notice changes within the first weeks of their plan, while long-standing problems take longer. Dr. Olsen re-checks as you go.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate, and lab tests are usually paid out of pocket. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate, and lab tests are usually paid out of pocket. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about functional medicine? We’ll tell you honestly if it’s right for you.',
};
