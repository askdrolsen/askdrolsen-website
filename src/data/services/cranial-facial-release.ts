import type { Service } from './types';

// Facts from the current askdrolsen.com Cranial Facial Release page (its conditions; CFR changes how
// the brain is working, including tension on the dura around the pituitary; Dr. Olsen evaluates which
// problem matters most first) and from patient reviews (balloon-assisted, through the nose, a series of
// visits, one of few offices in Southern California). Left out from the other site draft: "dramatically
// improving thyroid", CSF-pumping claims, "4 to 6 sessions" and "2 to 3 seconds" (unconfirmed), and
// "successfully addressed" claims.
export const cfr: Service = {
  slug: 'cranial-facial-release',
  name: 'Cranial Facial Release',
  meta: {
    title: 'Cranial Facial Release (CFR) in Lake Forest, CA | OC Integrative Health',
    description:
      'Cranial Facial Release (CFR) in Lake Forest, CA with Dr. Greg Olsen, D.C., one of few offices in Southern California offering it, for breathing problems, headaches, brain fog and more.',
  },
  hero: {
    h1: 'Cranial Facial Release in Lake Forest, CA',
    hook: 'Can’t breathe freely through your nose, or living with headaches, brain fog or poor sleep? Cranial Facial Release can open your airway and ease pressure in your head, without surgery.',
    lede:
      'Cranial Facial Release (CFR) uses a small balloon, gently placed in the nasal passage and briefly inflated, to free up the bones of the face and skull. Dr. Olsen is one of few practitioners in Southern California who offers it, and patients travel to Lake Forest for it.',
    image: {
      src: '/images/video-cranial-facial-release.webp',
      alt: 'Dr. Greg Olsen preparing a patient for Cranial Facial Release at OC Integrative Health',
      width: 640,
      height: 360,
    },
    facts: [
      { value: 'No surgery', label: 'No incisions or anesthesia' },
      { value: 'Seconds', label: 'Each inflation is over quickly' },
      { value: 'A short series', label: 'Usually a few visits' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    feature: {
      label: 'A patient’s story',
      quote: 'More than 21 months of a non-stop headache and no one could help me figure out how to stop the pain… After my first session I had relief the next day… I’ve had more days without a headache in two weeks than I have in 21 months.',
      name: 'Heath B.',
      source: 'Google review',
    },
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is Cranial Facial Release?',
    paragraphs: [
      'Cranial Facial Release is a non-surgical treatment that can **help you breathe more freely and relieve pressure in your head**, and patients often notice clearer breathing right away. The skull is made of many bones joined by flexible seams. Injury, concussion or old sports blows can leave them stuck, narrowing the airway and putting tension on the tissue around the brain.',
      'CFR works from the inside. A small balloon is gently placed in one nasal passage and briefly inflated, then removed. That quick pressure helps the bones of the face and skull move and settle, **opening the airway and easing tension**, including around the pituitary, the gland that helps run the thyroid.',
      'Dr. Olsen holds advanced certification in Cranial Facial Release and is a BioPosture Certified Sleep Specialist. Before treating, he does a thorough evaluation to find which problem matters most to you and **whether CFR is the right tool**.',
    ],
    video: {
      youtubeId: 'HdEW-aBCpUU',
      title: 'What Is Cranial Facial Release? The Treatment You Didn’t Know You Needed',
      thumbnail: { src: '/images/video-cranial-facial-release.webp', width: 640, height: 360 },
    },
    note: {
      title: 'Intense, but over in seconds',
      body: 'Each inflation feels like strong pressure in your nose and face for a moment. Many patients say they can breathe better as soon as they sit up.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How CFR works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit checks your history, breathing and nervous system.' },
      { title: 'A small balloon', body: 'It is gently placed in one nasal passage.' },
      { title: 'A quick inflation', body: 'A few seconds of strong pressure, then it is removed.' },
      { title: 'A short series', body: 'Different passages on different visits; Dr. Olsen won’t drag it out.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we see with Cranial Facial Release',
    intro: 'Most often for breathing problems and for symptoms that come from the head and nervous system.',
    items: [
      'Breathing obstructions',
      'Sleep apnea–type obstructions',
      'Sinus pressure',
      'Headaches and migraines',
      'TMJ and facial pain',
      'Vertigo and dizziness',
      'Concussion and mild brain injury',
      'Brain fog and memory concerns',
      'Insomnia and sleep problems',
      'Cognitive decline',
      'ADD and ADHD',
      'Thyroid symptoms',
      'Chronic stress',
      'Cranial nerve issues',
    ],
    note: 'Not sure whether CFR is a fit for you? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why CFR',
    title: 'Why patients travel for CFR',
    items: [
      { title: 'Breathe freely', body: 'Opens blocked nasal passages, often without surgery.' },
      { title: 'Relief from head pressure', body: 'Eases tension that can drive headaches, brain fog and poor sleep.' },
      { title: 'Rarely offered', body: 'Dr. Olsen is one of few practitioners in Southern California who does it.' },
      { title: 'A short series', body: 'A handful of visits, not months of appointments.' },
    ],
  },
  reviews: [
    {
      quote: 'I saw Dr. Olsen for 6 sessions of CFR (Cranial Facial Release). It was quite an amazing transformation. My memory for facts increased (Semantic memory). My energy increased overall.',
      name: 'Thomas M.',
      source: 'Google review',
    },
    {
      quote: 'Dr. Olsen is one of the few chiropractors in Southern California that offers this procedure and I flew in to OC to get it… I felt like I had been lied to my whole life that I was breathing properly… but NOW I am breathing properly.',
      name: 'Joel M.',
      source: 'Google review',
    },
    {
      quote: 'I came here seeking Cranial Facial Relief. I highly recommend trying this before any kind of surgery or drugs. It will open up those sinuses and drain out the blockage.',
      name: 'Chris T.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Have you seen or heard about Cranial Facial Release? It looks crazy, but the results are even more “out of this world.”',
    name: 'Heath B.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with CFR',
    items: [
      { label: 'Brain-Based Therapy', href: '/brain-based-therapy/', body: 'Gentle, targeted care to help your nervous system work in balance.' },
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'The wider approach to how your brain and nervous system are working.' },
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics, including the neck.' },
      { label: 'Thyroid Transformation', href: '/thyroid-transformation/', body: 'A root-cause plan for thyroid symptoms.' },
    ],
  },
  faqs: {
    title: 'Common questions about Cranial Facial Release',
    items: [
      { q: 'Does it hurt?', a: 'It is intense for a moment. Each inflation lasts only seconds and feels like strong pressure in your nose and face, a bit like getting water up your nose at the pool. It is over quickly, and many patients notice easier breathing right away.' },
      { q: 'How many treatments will I need?', a: 'CFR is done as a short series, with different nasal passages treated on different visits. Many patients need only a few; some need more. Dr. Olsen will recommend a number after your evaluation, and he will not stretch treatment out longer than your case calls for.' },
      { q: 'I already had sinus or septum surgery. Can CFR still help?', a: 'Often, yes. Some of our CFR patients had surgery first. Dr. Olsen reviews your surgical history during your evaluation before deciding whether CFR is right for you.' },
      { q: 'Why would it help with brain fog or thyroid symptoms?', a: 'CFR eases tension on the tissue around the brain, including near the pituitary, the gland that signals the thyroid. Dr. Olsen often sees brain fog, energy and thyroid-type symptoms improve when that tension is released, though results vary.' },
      { q: 'Is it the same as NST or a “balloon adjustment”?', a: 'They are closely related. Cranial Facial Release grew out of the Nasal Specific Technique (NST), and you may also hear it called a cranial or sinus balloon adjustment.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. CFR treatments are separate, and coverage varies. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. CFR treatments are separate, and coverage varies. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about Cranial Facial Release? We’ll tell you honestly if it’s right for you.',
};
