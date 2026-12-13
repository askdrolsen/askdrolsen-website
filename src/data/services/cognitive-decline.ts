import type { Service } from './types';

// Sixth and last Conditions page, built like Chronic Pain. Facts from the current askdrolsen.com
// Cognitive Decline page (brain fog, forgetfulness, slower processing; "not being heard by your doctor";
// anxiety or depression with memory loss; root cause, not "a pill for an ill"; FAQ: causes include aging,
// neurological conditions, past brain injuries, nutritional deficiencies; some causes are treatable) and
// Dr. Olsen's posts "Brain on Fire" (brain-based therapy; the brain's metabolism: circulation, oxygen,
// anemia, toxicity, inflammation; memory and brain fog after concussion or brain inflammation), "Boost
// Your Brain Power" and "Change Your Brain For The Better" (exercise, sleep, food, mental activity), "Why
// Your Brain Holds the Key to Healing" and his "Golf Courses, Pesticides & Your Brain Health" video
// (toxins). Owner (Dec 12): the practice follows the Bredesen Protocol; Dr. Olsen has certified training with
// Amen Clinics and has trained with Dr. Datis Kharrazian. Left out: any claim to treat Alzheimer's or dementia. Reviews: Rita B.
// (testing about dementia) leads; the others are about memory, a father's progress and root causes.
export const cognitiveDecline: Service = {
  slug: 'cognitive-decline',
  name: 'Cognitive Decline',
  section: 'Conditions',
  kind: 'condition',
  meta: {
    title: 'Memory Loss & Cognitive Decline Care in Lake Forest, CA | OC Integrative Health',
    description:
      'Memory loss and cognitive decline care in Lake Forest, CA with Dr. Greg Olsen, D.C.: find what is wearing on your brain, from blood sugar to inflammation, then a plan to protect it.',
  },
  hero: {
    h1: 'Memory & Cognitive Decline Care in Lake Forest, CA',
    hook: 'Losing words, forgetting names or rereading the same page twice? Dr. Olsen finds what’s slowing your brain down, then builds a plan to help protect and sharpen it.',
    lede: 'A root-cause approach to memory loss and brain fog.',
    // Share image only (the hero shows Rita B.'s review).
    image: {
      src: '/images/library/functional-neurology-patient-session.webp',
      alt: 'A neurofeedback session in a reclined chair at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 1600,
    },
    facts: [
      { value: 'Root cause', label: 'What’s wearing on your brain' },
      { value: 'Brain-based', label: 'How your brain areas work' },
      { value: 'Complex cases', label: 'When you’re told it’s just age' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'Great experience…..enjoyed all the discussions and testing about health and dementia. Dr Olsen is very knowledgeable and helpful. I highly recommend him.',
      name: 'Rita B.',
      source: 'Google review',
    },
  },
  signs: {
    title: 'When your memory starts slipping',
    // Owner (Dec 13): the current site's wording, lightly edited.
    intro: 'We understand the frustration and overwhelming feeling that comes with brain fog, forgetfulness and slower thinking. **If you’re tired of feeling like you’re losing yourself because your brain seems to be slipping away**, and like you’re not being heard by your doctor, we can help. Does any of this sound familiar?',
    items: [
      'A word is on the tip of your tongue, and it won’t come',
      'You reread the same page because nothing sticks',
      'You’ve gone quiet in fast conversations to keep up',
      'You write everything down so you won’t forget',
      'Your family has started finishing your sentences',
      'A parent had dementia, and you worry you’re next',
    ],
  },
  about: {
    eyebrow: 'How we help',
    title: 'Memory loss has causes worth checking',
    paragraphs: [
      'Memory loss isn’t always just age. **Many things that slow the brain can be found and treated**: blood sugar problems, low B12 or thyroid, poor sleep, inflammation, toxins, an old head injury, or a brain that isn’t getting enough blood flow.',
      'Dr. Olsen starts with a comprehensive consultation and exam, including how different areas of your brain are working, and may recommend additional testing. His care draws on **the Bredesen Protocol, his Amen Clinics Clinical Elite Brain Health Certification and his training with Dr. Datis Kharrazian**, plus 30+ years in practice and extensive postgraduate training in functional neurology and functional medicine.',
    ],
    image: {
      src: '/images/library/functional-neurology-patient-session.webp',
      alt: 'A relaxed neurofeedback session in a reclined chair, with sensors and a screen',
      width: 1200,
      height: 1600,
      ratio: '3 / 4',
    },
  },
  reviewsTitle: 'Patients and families who found answers.',
  reviews: [
    {
      quote: 'I believe this is the great environment for my dad to make meaningful connections and improvements in his health and body. Thank you for your dedication and passion in enhancing people’s lives. I’ve already witnessed progress in my dad since he started coming here.',
      name: 'Simone P.',
      source: 'Google review',
    },
    {
      quote: 'I saw Dr. Olsen for 6 sessions of CFR (Cranial Facial Release). It was quite an amazing transformation. My memory for facts increased (Semantic memory). My energy increased overall.',
      name: 'Thomas M.',
      source: 'Google review',
    },
    {
      quote: 'What sets them apart is their holistic approach, focusing on identifying and addressing the root causes of symptoms rather than simply managing them.',
      name: 'Anastasia N.',
      source: 'Google review',
    },
  ],
  // What wears on the brain, by the Circle of Health; nervous system first, one short sentence each.
  circle: {
    eyebrow: 'What wears on your brain',
    title: 'Six areas we check, not just your memory',
    intro: 'Memory loss rarely has one cause. Dr. Olsen is an expert in all six areas of the Circle of Health, **so every piece that’s slowing your brain gets treated.**',
    areas: [
      { title: 'Nervous system', body: 'Memory, focus and finding words rely on brain areas working together, and an exam shows which ones are lagging.', tools: [{ label: 'Functional neurology', href: '/functional-neurology/' }, { label: 'Brain-based therapy', href: '/brain-based-therapy/' }, { label: 'Neurofeedback', href: '/neurofeedback-biofeedback/' }, { label: 'Transcranial laser', href: '/laser-therapy/' }] },
      { title: 'Hormonal signaling', body: 'High or swinging blood sugar, low thyroid and hormone changes can all dull memory and focus.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional medicine', href: '/functional-medicine/' }] },
      { title: 'Immune and inflammation', body: 'Ongoing inflammation in the body can reach the brain and add to its wear.', tools: [{ label: 'Anti-inflammatory nutrition', href: '/functional-nutrition/' }, { label: 'Lab testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Gut health and toxic load', body: 'Low B12 and other nutrients, a leaky gut, and toxins such as mold or pesticides can all wear on the brain.', tools: [{ label: 'Functional nutrition', href: '/functional-nutrition/' }, { label: 'Lab testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Structural patterns', body: 'Old head and neck injuries, and poor blood flow to the brain, can leave it short on fuel.', tools: [{ label: 'Chiropractic care', href: '/chiropractor/' }, { label: 'Cranial Facial Release', href: '/cranial-facial-release/' }] },
      { title: 'Emotions', body: 'Stress, poor sleep, anxiety and low mood all make memory worse, and worrying about it adds more stress.', tools: [{ label: 'BrainTap', href: '/braintap-therapy/' }, { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' }] },
    ],
  },
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Feel sharp and sure of yourself again',
    items: [
      { title: 'Find your words', body: 'Fewer tip-of-the-tongue moments and less fog.' },
      { title: 'Keep doing what you love', body: 'Work, hobbies and time with family, with more confidence.' },
      { title: 'Peace of mind', body: 'Know what’s wearing on your brain, and what you can do about it.' },
      { title: 'One doctor, one plan', body: 'No more bouncing between specialists. Dr. Olsen looks at all of it together.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Memory and thinking problems we see',
    intro: 'Especially when you’ve been told it’s just age.',
    groups: [
      { title: 'Memory and thinking', items: ['Brain fog', 'Forgetfulness and memory lapses', 'Trouble finding words', 'Slower thinking and poor focus', 'Mild cognitive impairment'] },
      { title: 'Often alongside', items: ['A family history of dementia or Alzheimer’s', 'Memory changes after a head injury', 'Brain fog with fatigue, thyroid or blood sugar problems', 'Poor sleep, anxiety or low mood'] },
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How memory care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your history, then a neurological exam of memory, focus and brain function.' },
      { title: 'Testing, if needed', body: 'Such as blood sugar, B12, thyroid, inflammation or toxin labs.' },
      { title: 'Treatment program', body: 'Brain-based exercises, neurofeedback, nutrition and sleep and stress support.' },
      { title: 'Re-check', body: 'Dr. Olsen re-tests as you go, so you can see what is improving.' },
    ],
  },
  offerQuote: {
    quote: 'His diagnostic skills are exceptional. He will determine what is wrong and make a plan to help you.',
    name: 'hkymom46',
    source: 'Google review',
  },
  faqs: {
    title: 'Common questions about memory and cognitive decline',
    items: [
      { q: 'Isn’t memory loss just part of getting older?', a: 'Some slowing is normal. But memory changes that others notice, or that keep getting worse, are worth checking. Many causes, such as blood sugar problems, low B12, thyroid problems, poor sleep or inflammation, can be found and treated.' },
      { q: 'Do you treat Alzheimer’s or dementia?', a: 'Alzheimer’s and dementia are diagnosed by a medical doctor or neurologist, and we work alongside that care. What Dr. Olsen does is look for the things that can make memory and thinking worse, and treat them to support your brain.' },
      { q: 'What is the Bredesen Protocol?', a: 'An approach to cognitive decline developed by Dr. Dale Bredesen. Instead of looking for one cause, it looks for the many things that can wear on the brain, such as inflammation, blood sugar, hormones, nutrients and toxins, and addresses them together. Dr. Olsen uses it alongside his Amen Clinics brain health certification and his training with Dr. Datis Kharrazian.' },
      { q: 'When should I get help right away?', a: 'Sudden confusion, trouble speaking, weakness or numbness on one side, or a sudden change in memory can be signs of a stroke. Call 911 or go to the emergency room.' },
      { q: 'What testing will I need?', a: 'Usually a neurological exam of memory, focus and brain function first. Dr. Olsen is certified in the Montreal Cognitive Assessment (MoCA), a widely used memory and thinking screen. He may recommend lab work, such as blood sugar, B12, thyroid or inflammation markers, only when it will change your plan.' },
      { q: 'Do I have to stop my medication?', a: 'No. Never stop or change a medication without talking to the doctor who prescribed it. Our care works alongside it.' },
      { q: 'How long until I notice a difference?', a: 'It depends on what is driving your symptoms and how long you’ve had them. Think in months, not days. Dr. Olsen re-tests as you go, so you can see what is improving.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Worried about your memory? We’ll tell you honestly if we can help.',
};
