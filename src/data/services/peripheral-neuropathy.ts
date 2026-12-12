import type { Service } from './types';

// Fourth Conditions page, built like Chronic Pain. Facts from the current askdrolsen.com Peripheral
// Neuropathy page (numbness, tingling, burning, weakness, pain in feet, legs, hands or arms; causes:
// diabetes, nerve injuries, vitamin deficiencies, certain medications; non-surgical care aimed at the
// cause) and Dr. Olsen's two August 2026 blog posts ("Burning feet at 2 AM…": symptoms, causes including
// blood sugar even without diabetes, B12 and other nutrients, gut health, circulation, inflammation,
// toxins, thyroid, compression; "Told your nerve damage is permanent?": nerves can form new connections,
// functional neurology, PEMF for circulation, functional nutrition). Left out: the posts' statistics
// ("30-40% of cases have no clear cause", "hundreds of patients") and medication comparisons. No review is
// about peripheral neuropathy itself; the reviews are about numbness, tingling and nerve pain, and are
// titled that way.
export const peripheralNeuropathy: Service = {
  slug: 'peripheral-neuropathy',
  name: 'Peripheral Neuropathy',
  section: 'Conditions',
  kind: 'condition',
  meta: {
    title: 'Peripheral Neuropathy Treatment in Lake Forest, CA | OC Integrative Health',
    description:
      'Peripheral neuropathy treatment in Lake Forest, CA with Dr. Greg Olsen, D.C.: find why your nerves are misfiring, then drug-free care to help them heal, not just mask the pain.',
  },
  hero: {
    h1: 'Peripheral Neuropathy Treatment in Lake Forest, CA',
    hook: 'Burning, tingling or numb feet that keep you up at night? Dr. Olsen looks for why your nerves are misfiring, then helps them heal instead of just masking the pain.',
    lede: 'A root-cause approach to neuropathy.',
    // Share image only (the hero shows Shawn D.'s review).
    image: {
      src: '/images/light-therapy-legs-session.webp',
      alt: 'A patient relaxing during a light therapy session on her legs at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 900,
    },
    facts: [
      { value: 'Root cause', label: 'Why your nerves misfire' },
      { value: 'Drug-free', label: 'PEMF, laser, nutrition' },
      { value: 'Complex cases', label: 'When pills haven’t helped' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    // Owner (Dec 12): Shawn D.'s numbness story leads (feeling back in his foot, calf and thigh); it is
    // also the Spinal Traction hero. Jason D.'s general review moves to the reviews.
    feature: {
      label: 'A patient’s story',
      quote: 'I had numbness in my foot calf & thigh for 56 weeks, so I went to Dr Olsen, he was able to mend me back to health… & got the all the feeling back in all 3 areas that was numb, my Dr’s were shocked.',
      name: 'Shawn D.',
      source: 'Google review',
    },
  },
  signs: {
    title: 'When your feet burn, tingle or go numb at night',
    intro: 'Neuropathy is hard for others to see, so people assume you’re fine. **It can leave you sleepless, unsteady and worried about what comes next.** You may have been told it’s permanent and to learn to manage it. Does any of this sound familiar?',
    items: [
      'You wake up at night because your feet are burning',
      'Socks or bedsheets hurt against your skin',
      'You can’t tell if the bath water is hot or cold',
      'Your feet feel like you’re walking on cotton',
      'Buttons, keys or texting have gotten harder',
      'The pills dull it a little, but it keeps getting worse',
    ],
  },
  about: {
    eyebrow: 'How we help',
    title: 'Find out why your nerves are misfiring',
    paragraphs: [
      'Neuropathy is a symptom, not just a diagnosis. **Your nerves misfire for a reason**: blood sugar swings, low B12 or other nutrients, poor circulation, inflammation, toxins, a pinched nerve, or a thyroid that’s off. Find the reason, and your nerves have a chance to heal.',
      'Dr. Olsen considers all the different causes in his evaluation and treatment, with a neurological exam and lab testing. With 30+ years in practice and extensive postgraduate training in functional neurology and functional medicine, **he doesn’t accept “learn to live with it” as the answer.**',
    ],
    image: {
      src: '/images/light-therapy-legs-session.webp',
      alt: 'A patient relaxing during a light therapy session on her legs at OC Integrative Health',
      width: 1200,
      height: 900,
    },
  },
  reviewsTitle: 'Patients whose nerve pain finally eased.',
  reviews: [
    {
      quote: 'Best doctor I’ve ever met in my life. I’ve been to so many different doctors, chiropractors, massage therapists, physical therapists, and Dr.Olsen is without question, on a whole other level as far as being able to identify and correct the problems with the body.',
      name: 'Jason D.',
      source: 'Google review',
    },
    {
      quote: 'Dr. Olsen helped give me my life back. I’ve been dealing with trigger points for 7 years… Every day I would have tingling down my arm and now its gone.',
      name: 'Bart B.',
      source: 'Google review',
    },
    {
      quote: 'I first visited doctor Olsen due to extreme and debilitating neck and should pain, which was quickly diagnosed as a pinched nerve on C5. After a few months of therapy this issue was resolved and has not returned after a couple of years.',
      name: 'Phillip S.',
      source: 'Google review',
    },
  ],
  // What keeps neuropathy going, by the Circle of Health; nervous system first, one row each.
  circle: {
    eyebrow: 'What keeps neuropathy going',
    title: 'Six areas we check, not just your feet',
    intro: 'Neuropathy rarely has one cause. Dr. Olsen is an expert in all six areas of the Circle of Health, **so every piece that keeps your nerves misfiring gets treated.**',
    areas: [
      { title: 'Nervous system', body: 'Damaged nerves send false signals: burning, tingling or numbness. With the right, targeted stimulation, they can build new connections.', tools: [{ label: 'Functional neurology', href: '/functional-neurology/' }, { label: 'PEMF', href: '/pemf/' }, { label: 'Laser', href: '/laser-therapy/' }] },
      { title: 'Hormonal signaling', body: 'High or swinging blood sugar, even without diabetes, and thyroid problems are common causes of nerve damage.', tools: [{ label: 'Functional medicine', href: '/functional-medicine/' }, { label: 'Lab testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Gut health and toxic load', body: 'Low B12 and other nutrients, poor absorption from a stressed gut, and toxins such as heavy metals, mold or some medications can all harm nerves.', tools: [{ label: 'Lab testing', href: '/root-cause-lab-testing/' }, { label: 'Functional nutrition', href: '/functional-nutrition/' }] },
      { title: 'Immune and inflammation', body: 'Ongoing inflammation, including autoimmune conditions, damages nerves and slows their repair.', tools: [{ label: 'Anti-inflammatory nutrition', href: '/functional-nutrition/' }, { label: 'Lab testing', href: '/root-cause-lab-testing/' }] },
      { title: 'Structural patterns', body: 'A pinched nerve in the back or neck, or pressure at the wrist, can cause the same symptoms, and poor circulation starves nerves.', tools: [{ label: 'Spinal traction', href: '/spinal-traction-therapy/' }, { label: 'Chiropractic care', href: '/chiropractor/' }, { label: 'PEMF', href: '/pemf/' }] },
      { title: 'Emotions', body: 'Constant pain and lost sleep wear you down, and stress turns the pain up.', tools: [{ label: 'BrainTap', href: '/braintap-therapy/' }, { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' }] },
    ],
  },
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Sleep through the night again',
    items: [
      { title: 'Nights without burning feet', body: 'The goal: sleep that isn’t interrupted by nerve pain.' },
      { title: 'Steadier on your feet', body: 'Better feeling in your feet can mean better balance and fewer falls.' },
      { title: 'More than pills', body: 'Drug-free care aimed at why your nerves are misfiring.' },
      { title: 'One doctor, one plan', body: 'No more bouncing between specialists. Dr. Olsen looks at all of it together.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Nerve problems we see',
    intro: 'Especially when you’ve been told to learn to live with it.',
    groups: [
      { title: 'Types of neuropathy', items: ['Diabetic neuropathy', 'Neuropathy with no known cause', 'Neuropathy after chemotherapy', 'Nerve damage from low B12'] },
      { title: 'Symptoms', items: ['Burning feet', 'Numbness and tingling in hands or feet', 'Shooting nerve pain', 'Balance problems from numb feet'] },
      { title: 'Nerve pressure', items: ['Sciatica', 'Carpal tunnel syndrome', 'Pinched nerves in the neck or back'] },
    ],
    note: 'Not sure whether your symptoms are a fit? Call or text the office and we will tell you straight.',
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How neuropathy care works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit: your history, then a neurological, sensation and balance exam.' },
      { title: 'Testing, if needed', body: 'Such as blood sugar, B12 and other nutrient labs.' },
      { title: 'Treatment program', body: 'PEMF, laser, targeted exercises and nutrition for your nerves.' },
      { title: 'Re-check', body: 'Dr. Olsen re-tests as you go, so you can see what is improving.' },
    ],
  },
  offerQuote: {
    quote: 'He has quite literally fixed every problem I’ve had the last 10 years down to the root.',
    name: 'Nick A.',
    source: 'Google review',
  },
  faqs: {
    title: 'Common questions about neuropathy',
    items: [
      { q: 'I was told my nerve damage is permanent. Is it?', a: 'Not always. Nerves can repair and form new connections when the cause is treated and they get the right support. How much improves depends on the cause and how long you’ve had it; Dr. Olsen will tell you honestly what he expects in your case.' },
      { q: 'Do I have to have diabetes to get neuropathy?', a: 'No. Diabetes is the most common cause, but blood sugar swings without diabetes, low B12 or other nutrients, some medications, toxins, autoimmune conditions, thyroid problems and pinched nerves can all cause it.' },
      { q: 'What testing will I need?', a: 'Usually a neurological exam plus lab work, such as blood sugar, B12 and other nutrients, inflammation and thyroid markers. Dr. Olsen only recommends tests that will change your plan.' },
      { q: 'Do I have to stop my medication?', a: 'No. Never stop or change a medication without talking to the doctor who prescribed it. Our care works alongside it.' },
      { q: 'How long until I feel better?', a: 'It depends on the cause and how long the nerves have been affected. Nerves heal slowly, so think in months, not days. Dr. Olsen re-tests as you go, so you can see what is improving.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Testing and treatment are separate. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about neuropathy? We’ll tell you honestly if we can help.',
};
