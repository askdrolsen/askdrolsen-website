import type { Service } from './types';

// Facts from the current askdrolsen.com Functional Nutrition page: nutritional counseling as part of
// care; Dr. Olsen discusses options and helps choose the most agreeable yet nutritious plan; foods to
// avoid and healthy meals to raise energy and support immunity; vitamins and supplements; customized
// weight-loss programs; knowing which foods each body handles; its condition list. Left out: "tell
// with certainty", "permanently lose weight" and "reversal of type II diabetes" (overstated). Same
// plain-words layout as Functional Neurology and Functional Medicine. Complex-case positioning (owner, Dec 11).
export const functionalNutrition: Service = {
  slug: 'functional-nutrition',
  name: 'Functional Nutrition',
  section: 'Integrative Care',
  meta: {
    title: 'Functional Nutrition in Lake Forest, CA | OC Integrative Health',
    description:
      'Functional nutrition in Lake Forest, CA with Dr. Greg Olsen, D.C.: a food and supplement plan built for your body, for energy, digestion, weight loss and long-term health.',
  },
  hero: {
    h1: 'Functional Nutrition in Lake Forest, CA',
    hook: 'Tired, bloated, or stuck at a weight no diet will move, even after trying everything on your own? Functional nutrition finds what your body actually needs, and what it doesn’t, so you can feel better and stay that way.',
    lede: 'Nutrition and supplements matched to your body, not a one-size-fits-all diet.',
    image: {
      src: '/images/functional-nutrition-dispensary.webp',
      alt: 'A team member holding a protein meal replacement in the supplement dispensary at OC Integrative Health in Lake Forest, CA',
      width: 531,
      height: 609,
      ratio: '531 / 609', // uncropped portrait
    },
    facts: [
      { value: 'Complex cases', label: 'When diets and supplements haven’t worked' },
      { value: 'Food first', label: 'Plus the right supplements' },
      { value: 'Weight-loss plans', label: 'Customized to your goals' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'Several years ago he found my liver was not functioning well. He sent me to my doctor to have tests run… She wanted to put me on prescription meds… I began treatment with Dr. Olsen and retested 6 mo. later with test results almost normal.',
      name: 'Paul P.',
      source: 'Google review',
    },
  },
  signsAfterAbout: true,
  signs: {
    eyebrow: 'Is this you?',
    title: 'Does this sound familiar?',
    items: [
      'You’re tired most afternoons, or crash after meals',
      'Bloating, gas or an upset stomach are part of daily life',
      'Your weight won’t budge, even when you eat “healthy”',
      'Certain foods seem to make you feel worse',
      'Sugar or carb cravings run your day',
      'You’ve tried diets that worked for a while, then stopped',
      'You take supplements but aren’t sure they’re the right ones',
      'You’ve changed your diet on your own and still don’t feel right',
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'Functional nutrition, in plain words',
    paragraphs: [
      'Functional nutrition means **eating for your body, not for a trend**. The same food can help one person and hurt another, so the right plan depends on how your body is working.',
      'Dr. Olsen looks at your symptoms, history and, when it helps, testing such as food sensitivities and nutrient levels. Then he recommends which foods to avoid, which meals will give you energy and support your immune system, and **which supplements, if any, will actually help**.',
      'Many patients come after trying diets, cleanses and supplements on their own. With extensive postgraduate training in functional nutrition, Dr. Olsen connects what you eat to the rest of your health, from your gut and hormones to inflammation and energy, so **nutrition becomes part of fixing the cause, not another diet**.',
      'He works with you to find **a plan you can stick with**, not the strictest one possible. For weight loss, he offers programs customized to your goals.',
    ],
    image: {
      src: '/images/functional-nutrition-dispensary.webp',
      alt: 'A team member in the supplement dispensary at OC Integrative Health',
      width: 531,
      height: 609,
      ratio: '531 / 609', // uncropped portrait
    },
    compare: {
      left: { label: 'A generic diet', question: 'What works for most people?', body: 'One plan for everyone, often hard to stick with, and it may miss what your body actually reacts to or needs.' },
      right: { label: 'Functional nutrition', question: 'What does your body need?', body: 'A plan built on your symptoms, history and, when helpful, testing, adjusted as your body responds.' },
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How functional nutrition works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your symptoms, history and goals.' },
      { title: 'Testing, if needed', body: 'Such as food sensitivities or nutrient levels.' },
      { title: 'Your nutrition plan', body: 'Foods to avoid, meals that work, and the right supplements.' },
      { title: 'Re-check', body: 'Dr. Olsen adjusts the plan as your body responds.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we support with nutrition',
    intro: 'Nutrition is part of the plan for many conditions, most often alongside the rest of your care.',
    groups: [
      { title: 'Energy and mood', items: ['Chronic fatigue', 'Anxiety and poor concentration', 'Insomnia'] },
      { title: 'Gut and skin', items: ['Poor digestion', 'Crohn’s disease', 'Parasites', 'Rosacea', 'Viral warts'] },
      { title: 'Metabolism and hormones', items: ['Weight loss', 'Diabetes', 'High blood pressure', 'Menopause'] },
      { title: 'Brain and body', items: ['Alzheimer’s disease', 'Parkinson’s disease', 'Fibromyalgia'] },
    ],
    note: 'Not sure whether nutrition can help in your case? Call or text the office and we will tell you straight.',
  },
  reviewsTitle: 'Patients who’d already tried the diets.',
  reviews: [
    {
      quote: 'I have been to so many doctors and they just gave me a pill… I even lost weight over 55 pounds with NO exercise just changing my eating habits and focusing on my body mind and soul.',
      name: 'Shanda W.',
      source: 'Google review',
    },
    {
      quote: 'I made the mistake of self-diagnosing symptoms. I altered my diet and took many supplements, but was missing crucial information… With the proper knowledge from various tests, Dr. Olsen is treating my whole body, and it is healing itself.',
      name: 'Jj J.',
      source: 'Google review',
    },
    {
      quote: 'He found food sensitivities that were causing inflammation in my body that were adding to the pain. What a difference! He keeps me healthy through supplements my body needs instead of medications that patch the problem.',
      name: 'Catherine C.',
      source: 'Google review',
    },
    {
      quote: 'He eliminated certain foods he didn’t know were contributing to the growth of the candida and added supplements to help his intestines to heal naturally.',
      name: 'Vicki M.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Dr. Olsen is very informative & educated me on how to take better care of myself to live a longer, happier, healthier life.',
    name: 'Airma L.',
    source: 'Google review',
  },
  related: {
    title: 'Often part of functional nutrition',
    items: [
      { label: 'Functional Medicine', href: '/functional-medicine/', body: 'Finds the root causes behind symptoms, from gut to hormones.' },
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/', body: 'Food sensitivity, nutrient and other tests.' },
      { label: 'Thyroid Transformation', href: '/thyroid-transformation/', body: 'A root-cause plan for thyroid symptoms.' },
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics so your body can heal.' },
    ],
  },
  faqs: {
    title: 'Common questions about functional nutrition',
    items: [
      { q: 'Is this a diet?', a: 'Not a one-size-fits-all one. Your plan is built for your body and your life, and Dr. Olsen helps you choose options you can stick with.' },
      { q: 'I’ve already tried lots of diets and supplements. What’s different?', a: 'Most diets are built for the average person, and supplements bought on your own are a guess. Dr. Olsen starts with what your body is actually doing, through your history, exam and testing when it helps, and connects it to the rest of your health, so the plan targets the cause.' },
      { q: 'Will I need testing?', a: 'Sometimes. Food sensitivity and nutrient testing can show what your body reacts to or is missing. Dr. Olsen only recommends tests that will change your plan.' },
      { q: 'Do you offer weight-loss programs?', a: 'Yes. Dr. Olsen offers weight-loss programs customized to your goals and needs, built around which foods your body handles well.' },
      { q: 'Do I have to take a lot of supplements?', a: 'No. Food comes first. Supplements are recommended only where they will help, and your plan is adjusted as you improve.' },
      { q: 'Can I keep seeing my other doctors?', a: 'Yes. Nutrition works alongside your other care. Never stop or change a medication without talking to the doctor who prescribed it.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing, programs and supplements are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing, programs and supplements are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about functional nutrition? We’ll tell you honestly if it’s right for you.',
};
