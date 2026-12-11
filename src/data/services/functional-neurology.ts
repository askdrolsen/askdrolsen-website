import type { Service } from './types';

// Facts from the current askdrolsen.com Functional Neurology page: it looks for dysfunction in the
// nervous system to catch subtle changes before they become disease; three keys (where the failure is,
// the right stimulation, the right amount); Dr. Olsen uses vision, sound, smell, movement and balance
// to retrain the brain; supported by functional medicine (metabolism, diet and nutrition); without
// medication; its condition list (same as Brain-Based Therapy). The RightEye eye-tracking test is shown
// as one of the assessments (owner, Dec 10).
export const functionalNeurology: Service = {
  slug: 'functional-neurology',
  name: 'Functional Neurology',
  section: 'Integrative Care',
  meta: {
    title: 'Functional Neurology in Lake Forest, CA | OC Integrative Health',
    description:
      'Drug-free functional neurology in Lake Forest, CA with Dr. Greg Olsen, D.C. for dizziness, balance problems, headaches, brain fog, nerve pain and more, including eye-tracking assessment.',
  },
  hero: {
    h1: 'Functional Neurology in Lake Forest, CA',
    hook: 'Dizziness, headaches, brain fog or nerve pain that no one can explain? Functional neurology finds which part of your nervous system isn’t working well, then trains it to work better, without medication.',
    lede:
      'Functional neurology looks at how well your brain and nerves are working, not just whether a scan shows damage. Dr. Olsen measures where things are off, then uses targeted exercises for your eyes, balance and senses to help your nervous system recover.',
    image: {
      src: '/images/righteye-eye-tracking-station.webp',
      alt: 'The RightEye eye-tracking test station used in functional neurology exams at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 900,
      ratio: '4 / 3',
    },
    facts: [
      { value: 'Drug-free', label: 'No medication or surgery' },
      { value: 'Measured', label: 'Eye-tracking and neurological exams' },
      { value: 'Targeted', label: 'Exercises for your own brain' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is functional neurology?',
    paragraphs: [
      'Functional neurology is a drug-free way to help your brain and nervous system work better, and many patients find relief from dizziness, headaches, brain fog and pain after years of being told their tests are normal. It looks for subtle problems in how the nervous system is working, so they can be addressed before they become something bigger.',
      'Your eyes, balance, reflexes and coordination show a lot about how your brain is working. Dr. Olsen tests them carefully, including with the RightEye eye-tracking system, to find which areas are under- or over-working.',
      'Then he retrains those areas with the right input, in the right amount: exercises using vision, sound, smell, movement and balance. Because your brain also needs the right fuel, he supports the plan with functional medicine and nutrition.',
    ],
    video: {
      youtubeId: 'tGykaOSH1rI',
      title: 'Is It Your Brain…?',
      thumbnail: { src: '/images/video-is-it-your-brain.webp', width: 640, height: 298 },
    },
    note: {
      title: 'Measured, then trained',
      body: 'Your plan is built on what the exam actually shows, and re-checked as you go, so you can see your progress.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How functional neurology works',
    items: [
      { title: 'Find where it’s failing', body: 'Your $99 first visit tests eyes, balance, reflexes and coordination.' },
      { title: 'Choose the right input', body: 'Exercises for vision, sound, smell, movement or balance.' },
      { title: 'Get the amount right', body: 'Enough to strengthen the area, never so much it overwhelms it.' },
      { title: 'Re-check and progress', body: 'Dr. Olsen re-tests as you go and adjusts the plan.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we see with functional neurology',
    intro: 'Most often for symptoms that come from the nervous system, even when scans look normal.',
    items: [
      'Balance disorders',
      'Dizziness',
      'Headaches and migraines',
      'Neck pain',
      'Low back pain and sciatica',
      'Bulging or herniated discs',
      'Spinal stenosis',
      'Arm and shoulder pain',
      'Hip, knee and foot pain',
      'Carpal tunnel syndrome',
      'Numbness',
      'Fibromyalgia',
      'Restless legs',
      'Tremors and dystonia',
      'Insomnia',
      'Early Alzheimer’s symptoms',
      'MS symptoms',
      'Low immunity',
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why functional neurology',
    title: 'Why patients choose functional neurology',
    items: [
      { title: 'Answers when tests look normal', body: 'It measures how your nervous system works, where unexplained symptoms often start.' },
      { title: 'No medication', body: 'Works with your brain’s ability to adapt and get stronger.' },
      { title: 'You can see progress', body: 'Re-testing shows what is changing, visit by visit.' },
      { title: 'Brain and body together', body: 'Supported by functional medicine and nutrition.' },
    ],
  },
  reviews: [
    {
      quote: 'He discovered my son’s CNS system wasn’t functioning properly. His knowledge and treatment helped us through one of the most difficult times of our life.',
      name: 'Monica G.',
      source: 'Google review',
    },
    {
      quote: 'Originally we suffered injuries from a car accident, both physical and brain functioning. Within months my daughter was able to drastically increase the time and need between appointments because Dr. Olsen decreased recovery time.',
      name: 'Brenda G.',
      source: 'Google review',
    },
    {
      quote: 'From Brain injuries, to shoulders, to back, to legs, Dr. Oslen has helped me recover my entire body and keep me performing in peak condition.',
      name: 'Khali B.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'He treats the whole body to find what is causing the pain and uses various treatments to do so.',
    name: 'Terri B.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with functional neurology',
    items: [
      { label: 'Brain-Based Therapy', href: '/brain-based-therapy/', body: 'Gentle, targeted care to help your nervous system work in balance.' },
      { label: 'Neurofeedback & Biofeedback', href: '/neurofeedback-biofeedback/', body: 'Brain training that helps you settle into calmer, focused patterns.' },
      { label: 'Functional Medicine', href: '/functional-medicine/', body: 'Finds the root causes behind symptoms, from gut to hormones.' },
      { label: 'Cranial Facial Release', href: '/cranial-facial-release/', body: 'A gentle technique for the bones and pressure of the head and face.' },
    ],
  },
  faqs: {
    title: 'Common questions about functional neurology',
    items: [
      { q: 'How is this different from seeing a neurologist?', a: 'A neurologist looks mainly for disease or damage, often with scans, and treats it, often with medication. Functional neurology looks at how well your nervous system is working, finds the areas that are under-performing, and trains them with targeted exercises. The two can work side by side.' },
      { q: 'What is the RightEye test?', a: 'It is a quick, computer-based eye-tracking test. You watch a screen while it records how your eyes move. Eye movements are controlled by many parts of the brain, so the results help show which areas need support.' },
      { q: 'How is it different from brain-based therapy?', a: 'Functional neurology is the overall approach: measuring how your nervous system works and planning care around it. Brain-based therapy is the hands-on, targeted treatment Dr. Olsen uses within that plan.' },
      { q: 'How many visits will I need?', a: 'It depends on what the exam finds and how your nervous system responds. Dr. Olsen re-tests as you go, gives you a specific recommendation, and will not stretch treatment out longer than your case calls for.' },
      { q: 'Can I keep seeing my other doctors?', a: 'Yes. Functional neurology works alongside your other care. Never stop or change a medication without talking to the doctor who prescribed it.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Treatment visits are separate, and coverage varies. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Treatment visits are separate, and coverage varies. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about functional neurology? We’ll tell you honestly if it’s right for you.',
};
