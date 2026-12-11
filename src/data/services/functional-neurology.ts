import type { Service } from './types';

// Facts from the current askdrolsen.com Functional Neurology page: it looks for dysfunction in the
// nervous system to catch subtle changes before they become disease; three keys (where the failure is,
// the right stimulation, the right amount); Dr. Olsen uses vision, sound, smell, movement and balance
// to retrain the brain; supported by functional medicine (metabolism, diet and nutrition); without
// medication; its condition list (same as Brain-Based Therapy). RightEye eye tracking is mentioned only
// as one tool among several (owner, Dec 11); the hero leads with a patient's words instead.
// Complex-case positioning (owner, Dec 11), as on Chiropractic.
export const functionalNeurology: Service = {
  slug: 'functional-neurology',
  name: 'Functional Neurology',
  section: 'Integrative Care',
  meta: {
    title: 'Functional Neurology in Lake Forest, CA | OC Integrative Health',
    description:
      'Drug-free functional neurology in Lake Forest, CA with Dr. Greg Olsen, D.C. for dizziness, balance problems, headaches, brain fog, nerve pain and more.',
  },
  hero: {
    h1: 'Functional Neurology in Lake Forest, CA',
    hook: 'Dizzy, foggy or in pain, and told your tests are normal? Functional neurology finds the part of your nervous system that isn’t working as it should, then trains it to work better.',
    lede:
      'Think of it as physical therapy for your brain and nerves. Dr. Olsen measures how they are working, then uses specific exercises to strengthen what is weak.',
    image: {
      src: '/images/video-is-it-your-brain.webp',
      alt: 'Dr. Greg Olsen talking with a patient in his office at OC Integrative Health in Lake Forest, CA',
      width: 640,
      height: 298,
    },
    facts: [
      { value: 'Drug-free', label: 'No medication or surgery' },
      { value: 'Measured', label: 'Eyes, balance, reflexes and more' },
      { value: 'Complex cases', label: 'When other care hasn’t found answers' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'I have seen over 10 doctors for my balance disorder, vestibular migraine and deregulated nervous system (anxiety & panic attacks) and I can honestly say Dr. Olsen was the first doctor who took his time hearing my concerns.',
      name: 'Maria B.',
      source: 'Yelp review',
    },
  },
  signsAfterAbout: true,
  signs: {
    eyebrow: 'Is this you?',
    title: 'Does this sound familiar?',
    items: [
      'You feel dizzy, off-balance or unsteady on your feet',
      'Headaches or migraines keep coming back',
      'Brain fog makes it hard to focus or remember things',
      'Numbness, tingling or nerve pain that won’t settle down',
      'You never fully recovered from a concussion or injury',
      'Your MRI and labs came back “normal,” but you still don’t feel right',
      'Medication or therapy helped for a while, then stopped working',
      'You’ve seen several doctors and still don’t have answers',
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'Functional neurology, in plain words',
    paragraphs: [
      'Think of functional neurology as **physical therapy for your brain and nerves**. They run everything you do: balance, vision, movement, pain, sleep and focus. Functional neurology checks how well they are working, not only whether something is damaged.',
      'Like muscles, **the connections in your nervous system get stronger with the right exercise**. Dr. Olsen finds which areas are weak or working too hard, then gives them targeted exercises for your eyes, balance and senses, in just the right amount.',
      'Many of Dr. Olsen’s patients come **after seeing several specialists without answers**. With extensive postgraduate training in functional neurology and 30+ years in practice, he looks at how your whole nervous system works together, and supports the plan with nutrition and functional medicine, because your brain also needs the right fuel.',
    ],
    video: {
      youtubeId: 'tGykaOSH1rI',
      title: 'Is It Your Brain…?',
      thumbnail: { src: '/images/video-is-it-your-brain.webp', width: 640, height: 298 },
    },
    compare: {
      left: { label: 'A standard exam or scan', question: 'Is anything damaged?', body: 'It looks for disease or injury, like a tumor, a bleed or a pinched nerve. If nothing shows up, you are often told everything is normal.' },
      right: { label: 'Functional neurology', question: 'Is everything working as well as it should?', body: 'It measures how your nervous system performs, through your eye movements, balance, reflexes and coordination, and finds what can be improved.' },
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How functional neurology works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your history, then eye movements, balance, reflexes and coordination.' },
      { title: 'Treatment program', body: 'A plan built for you: targeted treatment for your symptoms.' },
      { title: 'Re-check', body: 'Dr. Olsen re-tests as you go, so you can see what is improving.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we see with functional neurology',
    intro: 'Especially when scans look normal and other care hasn’t found answers.',
    groups: [
      { title: 'Head and brain', items: ['Headaches and migraines', 'Brain fog and trouble focusing', 'Concussion recovery', 'Early Alzheimer’s symptoms', 'MS symptoms'] },
      { title: 'Balance and movement', items: ['Dizziness', 'Balance disorders', 'Tremors and dystonia', 'Restless legs'] },
      { title: 'Nerves and pain', items: ['Numbness and tingling', 'Neck, back and sciatica pain', 'Bulging or herniated discs', 'Spinal stenosis', 'Arm, shoulder, hip, knee and foot pain', 'Carpal tunnel syndrome', 'Fibromyalgia'] },
      { title: 'Sleep and resilience', items: ['Insomnia', 'Low immunity'] },
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  reviewsTitle: 'Patients who’d seen doctor after doctor first.',
  reviews: [
    {
      quote: 'I had spent months bouncing between physical therapy, pain centers, and different specialists without finding real relief or answers… his gentle, specialized approach to functional neurology and spinal care completely changed everything. He is the only doctor who has been able to truly help me.',
      name: 'Patricia P.',
      source: 'Google review',
    },
    {
      quote: 'Dr. Olsen has been able to find things that were brushed off or not considered by other doctors that had helped to improve my health.',
      name: 'Dejah B.',
      source: 'Google review',
    },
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
      { q: 'I’ve already seen several specialists. Can you still help?', a: 'Many of Dr. Olsen’s patients come after seeing other doctors, often with scans and labs that came back normal. Bring what you have; he will review it, run his own exam, and tell you honestly whether he can help.' },
      { q: 'What happens at the exam?', a: 'Dr. Olsen checks how your nervous system performs: eye movements, balance, reflexes, coordination and more. He may use tools such as RightEye, a computer-based eye-tracking test, along with hands-on testing. Together the results show which areas need support.' },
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
