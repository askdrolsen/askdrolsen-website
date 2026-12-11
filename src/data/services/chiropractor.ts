import type { Service } from './types';

// Facts from the current askdrolsen.com Chiropractic Care page: gentle adjustments and instruments;
// the spine as the main highway of the nervous system; misalignment can interrupt brain-body
// communication; spinal and posture screening first; care for athletes, children and expectant
// mothers; treats and helps prevent neck, back, shoulder, knee and ankle injuries. Left out: the
// pediatric disease list (asthma, colic, ADHD, bed wetting, ear infections and so on) and the
// pregnancy outcome claims (shorter labor, less pain medication, less postpartum) as unsupported.
// Same plain-words layout as the other Integrative Care pages. Hero sells Dr. Olsen's experience and
// training (owner, Dec 11): LACC 1994; postgraduate training in functional medicine, functional
// neurology, applied kinesiology and neuro-endocrine assessment (from the Our Approach page).
export const chiropractor: Service = {
  slug: 'chiropractor',
  name: 'Chiropractic Care',
  section: 'Integrative Care',
  meta: {
    title: 'Chiropractor in Lake Forest, CA | Dr. Greg Olsen, D.C. | OC Integrative Health',
    description:
      'Gentle chiropractic care in Lake Forest, CA with Dr. Greg Olsen, D.C., since 1994: back pain, neck pain, sciatica, headaches and sports injuries, with care that finds why the pain keeps coming back.',
  },
  hero: {
    h1: 'Lake Forest Chiropractor with 30+ Years of Experience',
    hook: 'Back or neck pain that keeps coming back? Dr. Olsen is one of the best in his field. With extensive postgraduate training, he finds why your symptoms return, then fixes the cause, so the relief lasts.',
    lede: 'Gentle chiropractic care that looks for the cause, not just the sore spot.',
    image: {
      src: '/images/chiropractic-adjustment-table.webp',
      alt: 'Dr. Greg Olsen giving a gentle chiropractic adjustment to a patient on the table at OC Integrative Health in Lake Forest, CA',
      width: 952,
      height: 505,
      ratio: '952 / 505', // uncropped
    },
    facts: [
      { value: 'Gentle', label: 'Hands-on and instrument adjustments' },
      { value: 'Postgraduate trained', label: 'Functional neurology, functional medicine, applied kinesiology' },
      { value: 'All ages', label: 'Athletes, kids and moms-to-be' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    // Owner (Dec 11): no adjustment photo worked in the hero; lead with a patient's result.
    feature: {
      label: 'A patient’s story',
      quote: 'When I first visited conventional doctors, they recommended surgery, but I wanted to explore other options… He started by focusing on the tendons in my legs for several months before even addressing my back, and once he got to the root of the problem, the improvement was incredible.',
      name: 'Riley H.',
      source: 'Google review',
    },
  },
  signs: {
    eyebrow: 'Is this you?',
    title: 'Does this sound familiar?',
    items: [
      'Back or neck pain keeps coming back',
      'Adjustments elsewhere help for a day, then wear off',
      'Headaches that start in your neck or shoulders',
      'You can’t turn your head or bend without stiffness',
      'Long hours at a desk leave you sore and tight',
      'Pain, numbness or tingling runs down a leg',
      'An old sports injury or car accident never fully healed',
      'You’ve been told surgery may be next',
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'Chiropractic care, in plain words',
    paragraphs: [
      'Your spine doesn’t move on its own. Muscles hold it in place, and your nervous system tells those muscles when to work. When some aren’t switching on properly, others overwork to make up for it, joints get pulled out of line, and pain or stiffness keeps coming back, even after an adjustment.',
      'Dr. Olsen starts with a full exam that includes applied kinesiology: simple muscle tests that show which muscles aren’t firing the way they should. Sometimes the sore spot isn’t the source. A knee, a foot or a weak muscle somewhere else can be pulling everything out of line.',
      'Then he uses gentle adjustments, by hand or with a precise instrument, to help your body move back into place, and pairs them with laser, PEMF, traction and nutrition when your case calls for it.',
    ],
    image: {
      src: '/images/chiropractic-instrument-adjustment.webp',
      alt: 'Dr. Greg Olsen using a gentle adjusting instrument on a patient’s hip',
      width: 1200,
      height: 800,
    },
    compare: {
      left: { label: 'A quick adjustment', question: 'Where does it hurt?', body: 'Adjust the sore spot, and repeat whenever the pain comes back.' },
      right: { label: 'Chiropractic care here', question: 'Why does it keep coming back?', body: 'A full exam of how your spine, joints, muscles and nerves work together, then gentle care for the cause.' },
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How chiropractic care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit, including a spinal and posture screening.' },
      { title: 'Treatment program', body: 'Gentle adjustments plus the therapies your case needs.' },
      { title: 'Re-check', body: 'Dr. Olsen re-checks as you go, so the relief holds.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Who we see for chiropractic care',
    intro: 'Especially when other care hasn’t worked.',
    groups: [
      { title: 'Cases other care hasn’t fixed', items: ['Pain that keeps coming back after adjustments elsewhere', 'Told you need surgery', 'Pain that’s still there after surgery', 'Problems you’ve had for years or decades', 'Old injuries and accidents', 'Pain that comes with other symptoms no one has connected'] },
      { title: 'Spine and joints', items: ['Low back pain', 'Neck pain', 'Sciatica', 'Headaches and migraines', 'Shoulder, hip, knee and ankle pain', 'TMJ'] },
    ],
    note: 'Not sure whether chiropractic is a fit for you? Call or text the office and we will tell you straight.',
  },
  reviewsTitle: 'Patients who’d tried other chiropractors first.',
  reviews: [
    {
      quote: 'I’ve been to allot of different Chiropractors in my history and none have been as effective and have so many valuable techniques to really get the body functioning properly again as fast and efficiently as Dr. Olsen.',
      name: 'J D.',
      source: 'Google review',
    },
    {
      quote: 'After going regularly to 2 different chiropractors that were on my insurance plan and not really noticing anything get better, I decided to bite the bullet and go outside of my plan. I’m very glad I did. Dr. Olson does much more than “crack your back” and send you on your way.',
      name: 'Cathy J.',
      source: 'Google review',
    },
    {
      quote: 'If you are looking for the best of the best then you need to go see Dr. Olsen. He is hands down the best chiropractor I have ever been too and I have been to many.',
      name: 'Jaime S.',
      source: 'Yelp review',
    },
    {
      quote: 'I have had the cervical problems since I was in sixth grade… About 12 years ago, another chiropractor introduced me to Dr. Olsen because he was unable to treat me effectively.',
      name: 'Jenean H.',
      source: 'Google review',
    },
    {
      quote: 'His treatment is not a typical chiropractic one and it’s a deeper holistic approach… Because of him, I can finally live a normal life again.',
      name: 'Kalay K.',
      source: 'Google review',
    },
    {
      quote: 'I have had neck pain for most of my adult life. I didn’t realize that I didn’t have to live that way… Now I can turn my head when changing lanes and the streets are a safer place for everyone.',
      name: 'Terri R.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'In the past, I have seen a couple other Chiropractors. The experience that I have with Dr. Olsen is much better.',
    name: 'Joshua T.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with chiropractic care',
    items: [
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/', body: 'Gentle decompression for back and neck pain.' },
      { label: 'Laser Therapy', href: '/laser-therapy/', body: 'Light energy that calms inflammation and supports repair.' },
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'Helps your brain and nervous system work better.' },
      { label: 'Shockwave Therapy', href: '/shockwave-therapy/', body: 'Sound waves that restart healing in stubborn injuries.' },
    ],
  },
  faqs: {
    title: 'Common questions about chiropractic care',
    items: [
      { q: 'Do adjustments hurt?', a: 'No. Dr. Olsen’s adjustments are gentle, and he can use a precise hand-held instrument instead of twisting or cracking. He adjusts to what you are comfortable with.' },
      { q: 'How is this different from other chiropractors I’ve seen?', a: 'Many patients come to us after other chiropractic care. The difference is the exam: Dr. Olsen looks for why the problem keeps coming back, across your spine, joints, muscles and nervous system, and treats that, often alongside other therapies and nutrition.' },
      { q: 'Do you see kids and pregnant women?', a: 'Yes. Dr. Olsen sees patients of all ages, including children and expectant mothers, and adjusts his approach to be gentle and appropriate for each.' },
      { q: 'How many visits will I need?', a: 'It depends on what the exam finds and how long the problem has been there. Dr. Olsen will give you a specific recommendation and will not stretch treatment out longer than your case calls for.' },
      {
        q: 'What does it cost, and do you take insurance?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Our team will walk you through costs and insurance before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Our team will walk you through costs and insurance before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about chiropractic care? We’ll tell you honestly if it’s right for you.',
};
