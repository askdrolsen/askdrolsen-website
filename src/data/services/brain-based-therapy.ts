import type { Service } from './types';

// Facts from the current askdrolsen.com Brain Based Therapy page: the "brain loop" (cerebellum →
// hemispheres → brain stem), stress disrupting it, a thorough neurological exam, therapies given to one
// side of the body to stimulate the opposite side of the brain, gentle hands-on work and precise
// adjustments or instruments, plus visual, sound, smell, heat and eye-movement stimulation; its
// condition list. Left out: "Early Alzheimer's symptoms", "MS symptoms" and "Low immunity" from that list
// (they read as treatment claims for serious diseases), and the other draft's quiz scores, "fixes the
// loop", "permanent" and made-up statistics.
export const brainBased: Service = {
  slug: 'brain-based-therapy',
  name: 'Brain-Based Therapy',
  meta: {
    title: 'Brain-Based Therapy in Lake Forest, CA | OC Integrative Health',
    description:
      'Drug-free brain-based therapy (functional neurology) in Lake Forest, CA with Dr. Greg Olsen, D.C. for headaches, dizziness, balance problems, chronic pain and more.',
  },
  hero: {
    h1: 'Brain-Based Therapy in Lake Forest, CA',
    hook: 'Headaches, dizziness or pain that no scan or specialist can explain? Brain-based therapy finds where your nervous system is out of balance and helps it work the way it should again, without medication.',
    lede:
      'Your brain controls everything your body does. When parts of it are not communicating well, symptoms can show up almost anywhere. Dr. Olsen uses a detailed neurological exam to find where, then gentle, targeted therapies to help restore balance.',
    image: {
      src: '/images/brain-based-therapy-hands-on.webp',
      alt: 'Dr. Greg Olsen giving gentle hands-on treatment to a patient’s head and neck at OC Integrative Health in Lake Forest, CA',
      width: 960,
      height: 1110,
      ratio: '960 / 1110', // portrait; top strip with a camera "HDR" label cropped off
    },
    facts: [
      { value: 'Drug-free', label: 'No medication or surgery' },
      { value: 'Gentle', label: 'Hands-on, precise and comfortable' },
      { value: 'Tailored', label: 'Built on your own neurological exam' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is brain-based therapy?',
    paragraphs: [
      'Brain-based therapy is a gentle, drug-free way to help your brain and nervous system work in balance again, and many patients find relief from headaches, dizziness, pain and poor sleep that other care has not touched. It is part of functional neurology: care that looks at how well your nervous system is working, not only at what shows on a scan.',
      'Your brain runs on a loop. The cerebellum sends signals to the left and right sides of the brain, which in turn help keep the brain stem calm and in check. Physical, chemical and emotional stress can weaken one part of that loop. When that happens, the brain stem can over-fire, and symptoms such as headaches, dizziness, pain, numbness or trouble sleeping can follow.',
      'Because each side of the body is controlled by the opposite side of the brain, Dr. Olsen can target the part that needs support. He gives specific, gentle input to one side of the body: precise adjustments, hands-on work, and light, sound, smell, heat or eye-movement exercises, so the weaker area gets the stimulation it needs.',
    ],
    image: {
      src: '/images/brain-based-therapy-sensory-stimulation.webp',
      alt: 'Dr. Greg Olsen using gentle sensory stimulation with a patient lying on the treatment table',
      width: 960,
      height: 533,
      ratio: '960 / 533',
    },
    note: {
      title: 'Specific to you, and gentle',
      body: 'No two plans look alike. Every therapy is chosen from your own exam, and nothing about it is forceful.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How brain-based therapy works',
    items: [
      { title: 'A detailed neurological exam', body: 'Your first visit is the $99 New Patient Consultation & Exam. Dr. Olsen checks balance, eye movements, reflexes, coordination and more to see which areas of your brain are under- or over-firing.' },
      { title: 'A plan for your brain', body: 'He explains what he found in plain language and builds a plan around it, often alongside nutrition and other care.' },
      { title: 'Gentle, targeted therapy', body: 'Treatment is given to one side of the body to stimulate the opposite side of the brain, with precise adjustments and sensory exercises.' },
      { title: 'Each visit builds on the last', body: 'The brain adapts with repetition. Dr. Olsen re-checks as you go and adjusts the plan as your nervous system responds.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we see with brain-based therapy',
    intro: 'Most often for symptoms that come from the nervous system, even when scans look normal.',
    items: [
      'Headaches and migraines',
      'Dizziness and balance problems',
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
      'Trouble sleeping',
      'Memory and focus concerns',
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why brain-based therapy',
    title: 'Why patients choose brain-based therapy',
    items: [
      { title: 'Answers when scans look normal', body: 'It looks at how your nervous system is working, which is often where unexplained symptoms come from.' },
      { title: 'No medication', body: 'A drug-free approach that works with your brain’s ability to adapt and heal.' },
      { title: 'Gentle and precise', body: 'Targeted, comfortable therapies, even for patients who are wary of forceful adjustments.' },
      { title: 'Part of a whole-person plan', body: 'Combined with nutrition, neurofeedback and other care when your case calls for it.' },
    ],
  },
  reviews: [
    {
      quote: 'After a frustrating search for help with a neurological disorder for over 2 years with no end in sight… I’m only half way through my initial treatment but am feeling so much better already.',
      name: 'Michelle R.',
      source: 'Google review',
    },
    {
      quote: '…a previous traumatic incident with a chiropractor left me terrified of ever allowing anyone to perform an adjustment again… his gentle, specialized approach to functional neurology and spinal care completely changed everything.',
      name: 'Patricia P.',
      source: 'Google review',
    },
    {
      quote: 'Not only has he helped me tremendously with my spinal problems, but also with my diet, nutrition, food sensitivities, and neurological problems that resulted from having Covid-19.',
      name: 'Jenean H.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'I’m feeling better, more balanced, and more informed about my health than I’ve felt in a long time.',
    name: 'Jordan M.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with brain-based therapy',
    items: [
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'The wider approach to how your brain and nervous system are working.' },
      { label: 'Neurofeedback & Biofeedback', href: '/neurofeedback-biofeedback/', body: 'Brain training that helps you settle into calmer, focused patterns.' },
      { label: 'Cranial Facial Release', href: '/cranial-facial-release/', body: 'A gentle technique for the bones and pressure of the head and face.' },
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/', body: 'Measures how your nervous system handles and recovers from stress.' },
    ],
  },
  faqs: {
    title: 'Common questions about brain-based therapy',
    items: [
      { q: 'Is brain-based therapy the same as functional neurology?', a: 'It is part of it. Functional neurology looks at how well your brain and nervous system are working. Brain-based therapy is the hands-on, targeted care Dr. Olsen uses to help restore that balance.' },
      { q: 'My MRI and tests came back normal. Can this still help?', a: 'Often, yes. Scans look for structural damage such as a tumor or bleed. They do not show how well different parts of the brain are communicating, which is what Dr. Olsen’s neurological exam looks at.' },
      { q: 'Does it hurt?', a: 'No. The therapies are gentle: precise adjustments, light touch, and exercises with light, sound, smell or eye movements. Patients who are nervous about forceful adjustments usually find it very comfortable.' },
      { q: 'How many visits will I need?', a: 'It depends on what the exam finds and how your nervous system responds. Dr. Olsen re-checks as you go, gives you a specific recommendation, and will not stretch treatment out longer than your case calls for.' },
      { q: 'Can I keep seeing my other doctors?', a: 'Yes. Brain-based therapy works alongside your other care. Never stop or change a medication without talking to the doctor who prescribed it.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Treatment visits are separate, and coverage varies. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Treatment visits are separate, and coverage varies. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about brain-based therapy? We’ll tell you honestly if it’s right for you.',
};
