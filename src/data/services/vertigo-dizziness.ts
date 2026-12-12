import type { Service } from './types';

// Second Conditions page, built like Chronic Pain. No current askdrolsen.com page exists (new address).
// Facts from Dr. Olsen's own words: the concussion podcast (eye movements, the cerebellum as the brain's
// balance and coordination center, the electronic sway/balance test, cranial nerve checks, unilateral
// adjustments, balance-stimulating exercises, a wobble chair, warm caloric stimulation) and the
// brain-based therapy post (vertigo and dizziness respond to brain-based therapy); RightEye eye tracking
// from the current Chronic Pain page. General drivers (inner ear, neck, blood sugar, blood pressure on
// standing, inflammation) also appear in the other site draft; its statistics and outcome percentages are
// left out as unsupported. Only one review is about dizziness (Maria B.); the others are about
// neurological problems other doctors couldn't solve.
export const vertigoDizziness: Service = {
  slug: 'vertigo-dizziness',
  name: 'Vertigo & Dizziness',
  section: 'Conditions',
  kind: 'condition',
  meta: {
    title: 'Vertigo & Dizziness Treatment in Lake Forest, CA | OC Integrative Health',
    description:
      'Vertigo and dizziness treatment in Lake Forest, CA with Dr. Greg Olsen, D.C.: eye-movement and balance testing to find why you’re dizzy, then drug-free care to retrain your balance.',
  },
  hero: {
    h1: 'Vertigo & Dizziness Treatment in Lake Forest, CA',
    hook: 'Dizzy, spinning or unsteady, and tired of waiting for the next spell? Dr. Olsen measures how your balance system actually works, then retrains the part that’s off.',
    lede: 'Functional neurology for dizziness other care hasn’t explained.',
    // Share image only (the hero shows Maria B.'s review).
    image: {
      src: '/images/righteye-eye-tracking-station.webp',
      alt: 'The RightEye eye-tracking station used to test eye movements and balance at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 900,
    },
    facts: [
      { value: 'Measured', label: 'Eye tracking and balance testing' },
      { value: 'Drug-free', label: 'Beyond motion-sickness pills' },
      { value: 'Complex cases', label: 'When other care hasn’t worked' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'I have seen over 10 doctors for my balance disorder, vestibular migraine and deregulated nervous system (anxiety & panic attacks) and I can honestly say Dr. Olsen was the first doctor who took his time hearing my concerns.',
      name: 'Maria B.',
      source: 'Yelp review',
    },
  },
  signs: {
    title: 'When the world won’t hold still',
    intro: 'Dizziness is hard to explain and easy to dismiss. **It can leave you anxious, unsteady and afraid of the next spell.** You may have been told your tests are normal, that it’s just age, or to learn to live with it. Does any of this sound familiar?',
    items: [
      'You reach for the wall or a railing just to feel steady',
      'The room spins when you roll over in bed or look up',
      'Busy stores or scrolling screens make you feel off',
      'You’ve stopped doing things because you’re afraid of falling',
      'You avoid driving when your head doesn’t feel right',
      'You were handed a motion-sickness pill and sent home',
    ],
  },
  about: {
    eyebrow: 'How we help',
    title: 'Find out why you’re dizzy',
    paragraphs: [
      'Dizziness is a symptom, not a diagnosis. **Your balance depends on your inner ear, your eyes and your neck all sending clear signals to your brain**, and your brain putting them together. When one is off, the world can spin, sway or feel unsteady, even when scans look normal.',
      'Dr. Olsen measures how your balance system actually works, with RightEye eye tracking, electronic balance testing and a hands-on neurological exam, then retrains the part that isn’t working. With 30+ years in practice and extensive postgraduate training in functional neurology, **he is used to the dizziness other care couldn’t explain.**',
    ],
    image: {
      src: '/images/righteye-patient-test.webp',
      alt: 'A patient taking the RightEye eye-tracking test at OC Integrative Health in Lake Forest, CA',
      width: 538,
      height: 602,
      ratio: '538 / 602', // uncropped portrait
    },
  },
  reviewsTitle: 'Patients who finally got answers.',
  reviews: [
    {
      quote: 'After a frustrating search for help with a neurological disorder for over 2 years with no end in sight and no one in the conventional neurological world seeming to care in the slightest… I’m only half way through my initial treatment but am feeling so much better already.',
      name: 'Michelle R.',
      source: 'Google review',
    },
    {
      quote: 'I had spent months bouncing between physical therapy, pain centers, and different specialists without finding real relief or answers… his gentle, specialized approach to functional neurology and spinal care completely changed everything.',
      name: 'Patricia P.',
      source: 'Google review',
    },
    {
      quote: 'Not only has he helped me tremendously with my spinal problems, but also with my diet, nutrition, food sensitivities, and neurological problems that resulted from having Covid-19.',
      name: 'Jenean H.',
      source: 'Google review',
    },
  ],
  // What keeps dizziness going, by the Circle of Health; nervous system first.
  circle: {
    eyebrow: 'What keeps dizziness going',
    title: 'Six areas we check, not just your inner ear',
    intro: 'Dizziness rarely has one cause. Dr. Olsen is an expert in all six areas of the Circle of Health, **so every piece that keeps you off balance gets treated.**',
    areas: [
      {
        title: 'Nervous system',
        body: 'Balance is a team effort: your inner ear, your eyes and your brain’s balance center all have to work together. When one falls out of step, you feel it.',
        parts: [
          { title: 'Inner ear (vestibular system)', body: 'The balance organ in your ear can send mixed signals, the classic cause of spinning.', tools: [{ label: 'Functional neurology', href: '/functional-neurology/' }, { label: 'Brain-based therapy', href: '/brain-based-therapy/' }] },
          { title: 'Eye movements and cranial nerves', body: 'Cranial nerves steer your eyes and carry balance signals from your inner ear. When they misfire, the world can seem to move or blur.', tools: [{ label: 'Eye-movement exercises', href: '/brain-based-therapy/' }, { label: 'Functional neurology', href: '/functional-neurology/' }] },
          { title: 'Your brain’s balance center (cerebellum)', body: 'It pulls every balance signal together. When it underperforms, you feel unsteady or clumsy.', tools: [{ label: 'Balance training', href: '/functional-neurology/' }, { label: 'Brain-based therapy', href: '/brain-based-therapy/' }, { label: 'Neurofeedback', href: '/neurofeedback-biofeedback/' }] },
        ],
      },
      { title: 'Structural patterns', body: 'Neck problems and old whiplash can scramble the position signals your neck sends to your brain, and stuck bones in the head and face can add pressure.', tools: [{ label: 'Chiropractic care', href: '/chiropractor/' }, { label: 'Cranial Facial Release', href: '/cranial-facial-release/' }, { label: 'Laser', href: '/laser-therapy/' }] },
      { title: 'Hormonal signaling', body: 'Blood sugar swings, blood pressure that drops when you stand up, and stress hormones can all make you light-headed.', tools: [{ label: 'Functional medicine', href: '/functional-medicine/' }, { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' }] },
      { title: 'Immune and inflammation', body: 'Inflammation, including after an illness, can affect the nerves that carry balance signals.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Anti-inflammatory nutrition', href: '/functional-nutrition/' }] },
      { title: 'Gut health and toxic load', body: 'Dehydration, low minerals and food sensitivities can leave you light-headed and foggy.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional nutrition', href: '/functional-nutrition/' }] },
      { title: 'Emotions', body: 'Dizziness and anxiety feed each other: fear of the next spell keeps your nervous system on high alert.', tools: [{ label: 'BrainTap', href: '/braintap-therapy/' }, { label: 'Neurofeedback', href: '/neurofeedback-biofeedback/' }] },
    ],
  },
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Feel steady on your feet again',
    items: [
      { title: 'Move without bracing', body: 'The goal: turn your head, roll over or look up without the room spinning.' },
      { title: 'Your confidence back', body: 'Drive, shop and walk without planning around the next dizzy spell.' },
      { title: 'More than a pill', body: 'Drug-free care, so motion-sickness medication isn’t your only option.' },
      { title: 'One doctor, one plan', body: 'No more bouncing between specialists. Dr. Olsen looks at all of it together.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Types of dizziness we see',
    intro: 'Especially dizziness other care hasn’t explained.',
    groups: [
      { title: 'Spinning and balance', items: ['Vertigo (the room spinning)', 'Dizziness when you roll over or look up', 'Feeling off balance or unsteady', 'Motion sensitivity'] },
      { title: 'Light-headed and foggy', items: ['Light-headed when you stand up', 'Vestibular migraine', 'Dizziness with headaches or brain fog'] },
      { title: 'After an injury', items: ['Dizziness after a concussion', 'Dizziness after whiplash'] },
    ],
    note: 'Not sure whether your dizziness is a fit? Call or text the office and we will tell you straight.',
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How dizziness care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your history, then a neurological and balance exam.' },
      { title: 'Testing, if needed', body: 'Such as RightEye eye tracking and electronic balance testing.' },
      { title: 'Treatment program', body: 'Targeted exercises and therapies for the part that isn’t working.' },
      { title: 'Re-check', body: 'Dr. Olsen re-tests as you go, so you can see what is improving.' },
    ],
  },
  offerQuote: {
    quote: 'He really took the time to listen, understand what was going on, and create a plan that actually worked for me.',
    name: 'Jordan M.',
    source: 'Google review',
  },
  faqs: {
    title: 'Common questions about vertigo and dizziness',
    items: [
      { q: 'What’s the difference between vertigo and dizziness?', a: 'Vertigo is the feeling that you or the room is spinning. Dizziness is broader: feeling light-headed, woozy, off balance or unsteady. Both are signs that the systems that keep you balanced aren’t working together as they should.' },
      { q: 'When should I go to the emergency room instead?', a: 'Call 911 if dizziness comes on suddenly with weakness or numbness on one side, trouble speaking, a drooping face, double vision or loss of vision, the worst headache of your life, or fainting. Those can be signs of a stroke or another emergency.' },
      { q: 'My MRI and hearing tests were normal. Can you still help?', a: 'Often, yes. Scans look for damage; Dr. Olsen measures how well your balance system is working, with eye tracking, balance testing and a neurological exam. Many patients come to us after normal tests. He will tell you honestly whether he can help.' },
      { q: 'Do I have to stop my medication?', a: 'No. Never stop or change a medication without talking to the doctor who prescribed it. Our care works alongside it.' },
      { q: 'How long until I feel better?', a: 'It depends on what is driving your dizziness and how long you have had it. Dr. Olsen re-tests as you go, so you can see what is improving.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about your dizziness? We’ll tell you honestly if we can help.',
};
