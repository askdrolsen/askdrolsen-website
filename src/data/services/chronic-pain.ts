import type { Service } from './types';

// First Conditions page (hub in the linking plan, DESIGN.md section 7). Facts from the current
// askdrolsen.com Chronic Pain page (pain lasting over three months, constant or on and off; root-cause
// approach; evaluation: history, functional neurology exam, RightEye, balance tracking, CNS Vital Signs,
// lab work; treatment: functional neurology exercises, sensory integration, PEMF, laser, dietary changes,
// anti-inflammatory supplements, chiropractic, myofascial release; its list of pain types) and Dr. Olsen's
// July 2026 blog post on the root causes of chronic pain (the body as one connected system; unstable feet,
// the psoas and iliacus; organs referring pain to muscles). Left out: "Fibromyalgia, also known as Myalgic
// Encephalitis" (they are different conditions), the CDC statistic, and Neuro Emotional Technique (not
// covered elsewhere on the new site). Story order: struggle, solution, why us (DESIGN.md section 1).
export const chronicPain: Service = {
  slug: 'chronic-pain',
  name: 'Chronic Pain',
  section: 'Conditions',
  kind: 'condition',
  meta: {
    title: 'Chronic Pain Treatment in Lake Forest, CA | OC Integrative Health',
    description:
      'Chronic pain treatment in Lake Forest, CA with Dr. Greg Olsen, D.C.: a whole-body exam to find why your pain won’t go away, then drug-free care aimed at the cause.',
  },
  hero: {
    h1: 'Chronic Pain Treatment in Lake Forest, CA',
    hook: 'Pain that’s lasted months or years, and nothing has fixed it? Dr. Olsen looks at your whole body to find why it won’t go away, then treats the cause, not just the pain.',
    lede: 'A whole-body approach to pain that other care hasn’t fixed.',
    // Share image only (the hero shows Ty L.'s review).
    image: {
      src: '/images/shockwave-knee-dr-olsen.webp',
      alt: 'Dr. Greg Olsen treating a patient’s knee at OC Integrative Health in Lake Forest, CA',
      width: 960,
      height: 1176,
    },
    facts: [
      { value: 'Root cause', label: 'Why it hurts, not just where' },
      { value: 'Drug-free options', label: 'Beyond pills and injections' },
      { value: 'Complex cases', label: 'When other care hasn’t worked' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'For the past three years, I’ve been battling persistent leg and back issue that seemed to resist every treatment I tried. I’ve visited numerous doctors, physical therapists, chiropractors, and acupuncturists in search of relief — but nothing worked… Today, I’m able to jog again, get back to my workouts, and tackle housework projects I had long abandoned.',
      name: 'Ty L.',
      source: 'Google review',
    },
  },
  signs: {
    title: 'You don’t have to keep living with pain',
    intro: 'When pain lasts for months or years, it wears you down. **It can leave you exhausted, frustrated and feeling dismissed.** You may have been told it’s just age, handed another prescription, or sent from specialist to specialist. Does any of this sound familiar?',
    items: [
      'Your pain has lasted more than three months',
      'You’ve tried physical therapy, medication, injections or other chiropractors',
      'It eases for a while, then always comes back',
      'Your scans don’t explain how much it hurts',
      'You’ve been told surgery is the next step',
      'Pain is taking away things you love',
    ],
  },
  about: {
    eyebrow: 'How we help',
    title: 'Find out why it won’t go away',
    paragraphs: [
      'Pain is your body’s alarm. When it keeps going off for months, the answer is rarely in the spot that hurts. **Dr. Olsen looks at your whole body as one connected system**, because the source is often somewhere else: unstable feet pulling your hips and back out of line, deep core muscles like the psoas not doing their job, or even an irritated organ sending pain to a muscle.',
      'Your nervous system matters too. Pain is felt in the brain, and after months of it the brain can stay on high alert. Depending on your case, the exam can include functional neurology testing, RightEye eye tracking, balance testing, a cognitive assessment and lab work, **so the plan targets the cause, not just the pain.**',
      'Then Dr. Olsen treats each piece that is keeping your pain going, in one plan (see below). With 30+ years in practice and extensive postgraduate training, **he is used to the pain other care couldn’t fix.**',
    ],
    image: {
      src: '/images/shockwave-knee-dr-olsen.webp',
      alt: 'Dr. Greg Olsen treating a patient’s knee at OC Integrative Health in Lake Forest, CA',
      width: 960,
      height: 1176,
      ratio: '960 / 1176', // uncropped portrait
    },
    compare: {
      left: { label: 'Managing the pain', question: 'How do we make it hurt less?', body: 'Pills, injections or rest that quiet the symptom for a while.' },
      right: { label: 'Treating the cause here', question: 'Why does it keep hurting?', body: 'A whole-body exam to find what keeps the pain going, then care aimed at that.' },
    },
  },
  // What keeps pain going, by the Circle of Health (owner, Dec 12); structural first, since that is where
  // most pain shows up. Tools from the current Chronic Pain page, Dr. Olsen's July 2026 blog post and the
  // service pages. To confirm with Dr. Olsen: orthotics (in the blog post), myofascial release (on the
  // current page).
  circle: {
    eyebrow: 'What keeps pain going',
    title: 'Six areas we check, not just the spot that hurts',
    intro: 'Pain rarely has one cause. Dr. Olsen looks at all six areas of the Circle of Health, **so every piece that keeps your pain going gets treated.**',
    areas: [
      {
        title: 'Structural patterns',
        parts: [
          { title: 'Muscles and fascia (myofascial pain)', body: 'Tight bands and trigger points that send pain to other places.', tools: [{ label: 'Myofascial release' }, { label: 'Laser', href: '/laser-therapy/' }, { label: 'Shockwave', href: '/shockwave-therapy/' }] },
          { title: 'Your foundation', body: 'Feet, hips and pelvis out of balance pull everything above them out of line.', tools: [{ label: 'Chiropractic care', href: '/chiropractor/' }, { label: 'Applied kinesiology muscle testing' }, { label: 'Orthotics' }] },
          { title: 'Discs and joints', body: 'Pressure on discs and nerves, and joints that have worn or stiffened.', tools: [{ label: 'Spinal traction', href: '/spinal-traction-therapy/' }, { label: 'Laser', href: '/laser-therapy/' }, { label: 'Adjustments', href: '/chiropractor/' }] },
        ],
      },
      { title: 'Nervous system', body: 'After months of pain, the brain can keep the alarm on even as tissue heals.', tools: [{ label: 'Functional neurology', href: '/functional-neurology/' }, { label: 'Brain-based therapy', href: '/brain-based-therapy/' }, { label: 'PEMF', href: '/pemf/' }] },
      { title: 'Immune and inflammation', body: 'Ongoing inflammation keeps tissue sore and slows healing.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Anti-inflammatory nutrition', href: '/functional-nutrition/' }] },
      { title: 'Gut health and toxic load', body: 'Food sensitivities and a stressed gut can drive inflammation and pain.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional nutrition', href: '/functional-nutrition/' }] },
      { title: 'Hormonal signaling', body: 'Stress hormones, thyroid and other hormones affect healing, sleep and how much pain you feel.', tools: [{ label: 'Functional medicine', href: '/functional-medicine/' }, { label: 'Lab testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Emotions', body: 'Stress and past trauma keep muscles guarded and turn pain up.', tools: [{ label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' }, { label: 'BrainTap', href: '/braintap-therapy/' }] },
    ],
  },
  reviewsTitle: 'Patients who’d lived with pain for years.',
  reviews: [
    {
      quote: 'I’ve suffered with low back and sciatica pain for more than 10 years… The chronic pain that I’ve lived with for so long is almost gone and I am enjoying life again!',
      name: 'Robbie W.',
      source: 'Google review',
    },
    {
      quote: 'I had spent months bouncing between physical therapy, pain centers, and different specialists without finding real relief or answers… He is the only doctor who has been able to truly help me.',
      name: 'Patricia P.',
      source: 'Google review',
    },
    {
      quote: 'I’ve been to so many different doctors, chiropractors, massage therapists, physical therapists, and Dr.Olsen is without question, on a whole other level as far as being able to identify and correct the problems with the body.',
      name: 'Jason D.',
      source: 'Google review',
    },
  ],
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Get back to living, not managing pain',
    items: [
      { title: 'Relief that can last', body: 'Treating what keeps the pain going is how relief can hold, instead of wearing off.' },
      { title: 'More than pills and injections', body: 'Drug-free options, so medication isn’t your only tool.' },
      { title: 'Back to what you love', body: 'Walks, workouts, a full night’s sleep, time with family. The goal is your life back.' },
      { title: 'One doctor, one plan', body: 'No more bouncing between specialists. Dr. Olsen looks at all of it together.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Types of chronic pain we see',
    intro: 'Especially pain that other care hasn’t fixed.',
    groups: [
      { title: 'Hard cases', items: ['Pain that’s still there after surgery', 'Pain from old injuries or accidents', 'Pain no scan can explain', 'Pain that keeps coming back'] },
      { title: 'Spine and joints', items: ['Low back pain', 'Neck pain', 'Sciatica', 'Arthritis and joint pain', 'Knee, hip and shoulder pain'] },
      { title: 'Head, nerves and muscles', items: ['Headaches and migraines', 'Nerve pain and neuropathy', 'Fibromyalgia', 'Muscle pain (myalgia)'] },
    ],
    note: 'Not sure whether your pain is a fit? Call or text the office and we will tell you straight.',
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How chronic pain care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your history, then a whole-body and neurological exam.' },
      { title: 'Testing, if needed', body: 'Such as RightEye, balance testing or lab work.' },
      { title: 'Treatment program', body: 'A plan aimed at the cause, with the therapies your case needs.' },
      { title: 'Re-check', body: 'Dr. Olsen re-tests as you go, so the relief holds.' },
    ],
  },
  offerQuote: {
    quote: 'No one gets my body out of pain and functioning again better than Dr.Olsen!',
    name: 'J D.',
    source: 'Google review',
  },
  // Hub links (DESIGN.md section 7): the services that treat chronic pain.
  related: {
    eyebrow: 'How we treat it',
    title: 'Treatments for chronic pain',
    items: [
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Finds why the pain keeps coming back, then fixes the cause.' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/', body: 'Gentle decompression for disc and nerve pain.' },
      { label: 'Laser Therapy', href: '/laser-therapy/', body: 'Light energy that calms inflammation and supports repair.' },
      { label: 'Shockwave Therapy', href: '/shockwave-therapy/', body: 'Sound waves that restart healing in stubborn injuries.' },
      { label: 'PEMF Therapy', href: '/pemf/', body: 'Gentle magnetic pulses that support your body’s own healing.' },
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'Calms a nervous system stuck on high alert.' },
      { label: 'Brain-Based Therapy', href: '/brain-based-therapy/', body: 'Targeted care for pain that comes from the nervous system.' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/', body: 'Food and supplements that calm inflammation.' },
    ],
  },
  faqs: {
    title: 'Common questions about chronic pain',
    items: [
      { q: 'What counts as chronic pain?', a: 'Pain that lasts more than three months. It can be there all the time or come and go, and it can be anywhere in your body.' },
      { q: 'I’ve tried everything. Why would this be different?', a: 'Most care treats the spot that hurts. Dr. Olsen looks for why it keeps hurting, across your joints, muscles, nervous system, nutrition and even your organs, and treats that. He will tell you honestly at your first visit whether he thinks he can help.' },
      { q: 'Do I have to stop my pain medication?', a: 'No. Never stop or change a medication without talking to the doctor who prescribed it. Our care works alongside it.' },
      { q: 'Will I need tests?', a: 'Only if they will change your plan. Depending on your case, that may be RightEye eye tracking, balance testing, a cognitive assessment or lab work.' },
      { q: 'How long until I feel better?', a: 'It depends on what is driving your pain and how long you have had it. Some patients notice changes within the first few visits; long-standing pain takes longer. Dr. Olsen re-tests as you go.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about your pain? We’ll tell you honestly if we can help.',
};
