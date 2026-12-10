import type { Service } from './types';

// Facts from the current askdrolsen.com PEMF page and its FAQ: the Pulse XL Pro system (table, chair,
// pads, paddles, rings), fully clothed, 30/60/90-minute sessions, "start with three 1-hour sessions
// within 10 days", at least twice a week at first, packages, no referral needed, not an insurance
// provider, certified staff, and its who-should-not list. Left out: "recharge every cell", cell
// "voltage", NASA, and the FDA history as written (the 2011 depression clearance was for a different
// technology, and the practice's own device's clearance is unconfirmed). Owner (Dec 10): the $199
// introductory offer stays, and every new patient starts with the $99 exam.
export const pemf: Service = {
  slug: 'pemf',
  name: 'PEMF Therapy',
  meta: {
    title: 'PEMF Therapy in Lake Forest, CA | OC Integrative Health',
    description:
      'Relaxing, drug-free PEMF (pulsed electromagnetic field) therapy in Lake Forest, CA with Dr. Greg Olsen, D.C. to support pain relief, recovery and energy. Fully clothed.',
  },
  hero: {
    h1: 'PEMF Therapy in Lake Forest, CA',
    hook: 'Worn down by pain, fatigue or a slow recovery? PEMF uses gentle magnetic pulses to support your body’s own healing while you simply relax, fully clothed.',
    lede:
      'Pulsed electromagnetic field (PEMF) therapy sends gentle, pulsing magnetic fields deep into the body to support circulation, recovery and relaxation. Dr. Olsen makes it one part of a single, coordinated plan, alongside chiropractic care, laser, nutrition and the rest of your care.',
    image: {
      src: '/images/pemf-chair-dr-olsen.webp',
      alt: 'Dr. Greg Olsen setting up a PEMF session for a patient in the PEMF chair at OC Integrative Health in Lake Forest, CA',
      width: 960,
      height: 1280,
      ratio: '3 / 4', // uncropped portrait
    },
    facts: [
      { value: 'Fully clothed', label: 'Just sit or lie back and relax' },
      { value: 'Drug-free', label: 'No needles or medication' },
      { value: '$199 intro offer', label: 'For new PEMF patients' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is PEMF therapy?',
    paragraphs: [
      'PEMF therapy is a relaxing, drug-free way to support your body’s natural healing, and many patients use it to help with pain, fatigue and recovery after injury or surgery. Gentle magnetic pulses pass through your clothes and deep into muscles, joints and bone while you sit or lie back.',
      'Every cell in your body runs on tiny electrical charges. Injury, inflammation, stress and illness can wear them down. PEMF is designed to support that natural charge, along with circulation and the body’s repair processes, so your cells have what they need to heal.',
      'At OC Integrative Health, we use the Pulse XL Pro system, with a full-body table, a reclining chair, and pads and paddles to focus on one area. Dr. Olsen combines it with chiropractic care, nutrition and other therapies, so your body gets support from every side.',
    ],
    image: {
      src: '/images/pemf-therapy-room.webp',
      alt: 'The PEMF therapy room at OC Integrative Health, with the PEMF chair and table',
      width: 1200,
      height: 900,
      ratio: '4 / 3',
    },
    note: {
      title: 'Easy, and surprisingly relaxing',
      body: 'You stay fully clothed and feel a soft pulsing or tapping. Many patients find it so relaxing they doze off.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How a session works',
    items: [
      { title: 'We find the real source', body: 'Your first visit is the $99 New Patient Consultation & Exam. Dr. Olsen looks at your history and health goals to decide whether PEMF fits, and how.' },
      { title: 'Settle in, fully clothed', body: 'Relax on the PEMF table or in the reclining chair. There is nothing to take off except your shoes, if you like.' },
      { title: 'Gentle pulsing', body: 'The intensity is set to your comfort. Sessions run 30, 60 or 90 minutes, depending on what you need.' },
      { title: 'Each visit builds on the last', body: 'The effects are cumulative, so most people start with three 1-hour sessions within about 10 days, then continue on a schedule that fits.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Who we use PEMF with',
    intro: 'Most often part of the plan for pain, fatigue and recovery, alongside the rest of your care.',
    items: [
      'Chronic pain',
      'Joint pain and stiffness',
      'Back and neck pain',
      'Recovery after injury',
      'Recovery after surgery',
      'Fatigue and low energy',
      'Muscle aches and tension',
      'Trouble relaxing or sleeping',
    ],
    note: 'Not sure whether PEMF is a fit for you? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why PEMF',
    title: 'Why patients add PEMF to their care',
    items: [
      { title: 'Supports your body’s own healing', body: 'Designed to support circulation and the repair processes your body already uses.' },
      { title: 'Relief without medication', body: 'A drug-free option for pain and stiffness, with no needles and no downtime.' },
      { title: 'Deeply relaxing', body: 'Nothing to do but rest. Many patients leave calmer than they came in.' },
      { title: 'Safe with most implants', body: 'Metal screws, plates, rods and joint replacements are not a problem.' },
    ],
  },
  reviews: [
    {
      quote: 'Dr Olsen worked with me after my cancer surgery, I was very weak and dependent on pain medications. He started me off on the EMPF bed which help recharge weak cells, that bed did wonders for me.',
      name: 'Shawn D.',
      source: 'Google review',
    },
    {
      quote: 'I’ve had cancer twice, surgeries, chemotherapy, and radiation. Dr. Olsen has used adjustments, nutrition, and therapeutic modalities including PEMF to restore my health and wellbeing.',
      name: 'hkymom46',
      source: 'Google review',
    },
    {
      quote: 'My wife visited with some health concerns regarding lack of energy. He was able to offer solutions with supplements, diet, therapies, and other means to have her feeling like her normal self again.',
      name: 'Scott M.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'He heals the person as a whole and wants you to heal as quickly as possible.',
    name: 'Brenda G.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with PEMF',
    items: [
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics so your body can heal.' },
      { label: 'Laser Therapy', href: '/laser-therapy/', body: 'Light energy that calms inflammation and supports repair.' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/', body: 'Gentle decompression for back and neck pain.' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/', body: 'Food and supplements that give your body what it needs to recover.' },
    ],
  },
  faqs: {
    title: 'Common questions about PEMF therapy',
    items: [
      { q: 'Does PEMF therapy hurt?', a: 'No. You feel a gentle pulsing or tapping where the field reaches your body. Many patients doze off during their session.' },
      { q: 'Do I have to undress?', a: 'No. PEMF works through clothing, so you stay fully dressed. You are welcome to take off your shoes.' },
      { q: 'How long are sessions, and how many will I need?', a: 'Sessions run 30, 60 or 90 minutes. Because the effects build up, the best place to start is three 1-hour sessions within about 10 days, at least twice a week. After that, we recommend a schedule based on your case, and we offer packages and maintenance plans.' },
      { q: 'Is it safe if I have a joint replacement or metal hardware?', a: 'Yes. Metal screws, plates, rods and joint replacements do not stop you from having PEMF.' },
      { q: 'Who should not have PEMF?', a: 'PEMF is not an option if you have a pacemaker or any implanted electronic device, are pregnant, or have a history of seizures. Ask us about other therapies that may help.' },
      { q: 'How will I feel afterward?', a: 'Most people feel relaxed and well. If you feel tired or achy afterward, let us know so we can make your next session gentler. Drinking plenty of water before and after helps.' },
      { q: 'Do I need a referral?', a: 'No. Many patients come at their doctor’s suggestion, but a referral is not required. Every new patient starts with the $99 New Patient Consultation & Exam, so Dr. Olsen can make sure PEMF is right for you.' },
      {
        q: 'What does PEMF cost, and does insurance cover it?',
        a: 'Every new patient starts with the $99 New Patient Consultation & Exam. After that, PEMF has a $199 introductory offer for new PEMF patients; our team will walk you through what it includes and any costs before you begin. We are not an in-network provider for insurance companies, so PEMF sessions are paid directly. You can ask your insurer about reimbursement, or check whether your Health Savings Account can be used. See our insurance and payment page for details.',
        html: 'Every new patient starts with the $99 New Patient Consultation & Exam. After that, PEMF has a $199 introductory offer for new PEMF patients; our team will walk you through what it includes and any costs before you begin. We are not an in-network provider for insurance companies, so PEMF sessions are paid directly. You can ask your insurer about reimbursement, or check whether your Health Savings Account can be used. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about PEMF therapy? We’ll tell you honestly if it’s right for you.',
};
