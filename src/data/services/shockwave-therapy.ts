import type { Service } from './types';

// Content from the "Shockwave therapy page" draft (Claude Design project).
export const shockwave: Service = {
  slug: 'shockwave-therapy',
  name: 'Shockwave Therapy',
  meta: {
    title: 'Shockwave Therapy in Lake Forest, CA | OC Integrative Health',
    description:
      'Drug-free, non-invasive shockwave therapy in Lake Forest, CA with Dr. Greg Olsen, D.C. for stubborn tendon, heel, shoulder and back pain. No downtime.',
  },
  hero: {
    h1: 'Shockwave Therapy in Lake Forest, CA',
    hook: 'Heel, elbow or shoulder pain that hasn’t healed on its own? Shockwave therapy helps your body restart the repair.',
    lede:
      'Shockwave stimulates blood flow and tissue repair using focused acoustic pressure waves. No needles, surgery or downtime. Dr. Olsen makes it one part of a single, coordinated plan, alongside chiropractic care, laser, PEMF and nutrition when your case calls for it.',
    image: {
      src: '/images/shockwave-knee-dr-olsen.webp',
      alt: 'Dr. Greg Olsen giving shockwave therapy to a patient’s knee at OC Integrative Health in Lake Forest, CA',
      width: 960,
      height: 1176,
      ratio: '4 / 5', // uncropped portrait
    },
    facts: [
      { value: 'Non-invasive', label: 'No needles, surgery or medication' },
      { value: '10–20 min', label: 'Typical session length' },
      { value: 'No downtime', label: 'Back to your day right after' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is shockwave therapy?',
    paragraphs: [
      'Shockwave therapy (also called acoustic wave therapy or EPAT) delivers high-energy sound waves through the skin and into injured tissue. Those waves create a controlled micro-stress in the area — the signal your body needs to start a fresh healing response.',
      'When an injury becomes chronic, the tissue often gets stuck: circulation drops, scar tissue builds up, and the repair process stalls months or years after the original injury. Shockwave therapy is designed to interrupt that stall — increasing blood flow, helping break down adhesions and calcification, and stimulating the cells that rebuild tendon, muscle and fascia.',
      'At OC Integrative Health it is rarely used alone. Dr. Olsen combines shockwave with chiropractic care, laser, PEMF and functional nutrition so the tissue heals and the reason it broke down gets addressed.',
    ],
    image: {
      src: '/images/shockwave-shoulder-treatment.webp',
      alt: 'Shockwave therapy on a patient’s shoulder at OC Integrative Health',
      width: 960,
      height: 1139,
      ratio: '960 / 1139', // uncropped portrait
    },
    note: {
      title: 'A gentle, honest expectation',
      body: 'Most patients feel a tapping pressure and mild tenderness during treatment, and many notice improvement within the first few sessions. A typical plan is 4–8 visits about a week apart — but results vary, and Dr. Olsen will tell you honestly if he doesn’t think shockwave is right for your case.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How a session works',
    intro: 'Nothing about this should feel intimidating. Here is the whole process, start to finish.',
    items: [
      { title: 'We find the real source', body: 'Your first visit is the $99 New Patient Consultation & Exam. Dr. Olsen evaluates movement, muscle response and the tissue itself to pinpoint what is actually driving your pain — which is often not where you feel it — and tells you whether shockwave fits.' },
      { title: 'Treatment, 10–20 minutes', body: 'A conductive gel is applied and the handpiece is moved over the area, delivering rapid acoustic pulses. Intensity is dialed to your comfort the entire time.' },
      { title: 'Back to your day', body: 'No recovery time and no sedation. You may feel a mild soreness for a day, similar to a good workout, while healing gets underway.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we treat with shockwave',
    intro: 'Most often used for tendon, fascia and other soft-tissue pain that has lingered past the point where rest and stretching should have worked.',
    items: [
      'Plantar fasciitis & heel pain',
      'Achilles tendinopathy',
      'Tennis & golfer’s elbow',
      'Rotator cuff & shoulder pain',
      'Knee pain & jumper’s knee',
      'Hip & gluteal tendon pain',
      'Shin splints',
      'Trigger points & muscle knots',
      'Scar tissue & adhesions',
      'Chronic low back pain',
      'Osteoarthritis-related pain',
      'Peripheral neuropathy',
    ],
    note: 'Not sure whether your issue is a fit? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why shockwave',
    title: 'Why patients choose shockwave first',
    intro: 'A conservative, drug-free option that fits into a real schedule — and into a plan that looks at the whole picture.',
    items: [
      { title: 'Before injections or surgery', body: 'A conservative option worth trying first — nothing about it closes the door on other care later.' },
      { title: 'Drug-free relief', body: 'No prescriptions, no steroids, no masking the pain while the cause stays untouched.' },
      { title: 'Fits a real schedule', body: 'Short appointments with no downtime, so treatment doesn’t cost you work or training time.' },
      { title: 'Part of a whole-person plan', body: 'Paired with adjustments, nutrition and nervous-system care so the tissue has what it needs to rebuild.' },
    ],
  },
  reviews: [
    {
      quote: 'For the past three years, I’ve been battling persistent leg and back issue that seemed to resist every treatment I tried… Today, I’m able to jog again, get back to my workouts, and tackle housework projects I had long abandoned.',
      name: 'Ty L.',
      source: 'Google review',
    },
    {
      quote: 'I have been dealing with sciatica pain for over 2 years… nothing worked long term (all short term fixes). Within one session Dr Olsen identified my problem and how to fix it… I can’t recommend him enough and now tell anyone that is dealing with chronic pain to at least get evaluated.',
      name: 'Brendon G.',
      source: 'Google review',
    },
    {
      quote: 'He’s been taking care of my brutal lifestyle for over a decade from feet, to back, to shoulders, to jaw. He has quite literally fixed every problem I’ve had the last 10 years down to the root.',
      name: 'Nick A.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Been coming here roughly a decade for back/shoulder problems as I work construction. Dr. Olsen is second to none… he fixes the root issue.',
    name: 'Thomas R.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with shockwave',
    items: [
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics that load injured tissue.' },
      { label: 'Laser Therapy', href: '/laser-therapy/', body: 'Light energy that supports cell repair and calms inflammation.' },
      { label: 'PEMF Therapy', href: '/pemf/', body: 'Pulsed magnetic fields that support circulation and recovery.' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/', body: 'Gentle decompression for back and neck pain.' },
    ],
  },
  faqs: {
    title: 'Common questions about shockwave therapy',
    items: [
      { q: 'Does shockwave therapy hurt?', a: 'Most people describe it as a strong tapping or pulsing sensation, and some tenderness when we pass over the injured spot. It is well tolerated without numbing, and the intensity is adjusted to your comfort throughout the session.' },
      { q: 'How many sessions will I need?', a: 'A typical course is 4 to 8 sessions, usually about a week apart. Dr. Olsen will give you a specific recommendation after your evaluation, and he will not stretch treatment out longer than your case calls for.' },
      { q: 'How soon will I notice a difference?', a: 'Many patients feel some relief in the first two or three visits, with continued improvement over the weeks after the final session as tissue remodels. Chronic, long-standing injuries generally take longer than recent ones.' },
      { q: 'Is there anyone who shouldn’t have it?', a: 'Shockwave is not appropriate during pregnancy, over a blood clot or open wound, with certain bleeding disorders or blood thinners, over an active infection or tumor, or near implanted devices. We review your full history first.' },
      {
        q: 'What does it cost, and is it covered by insurance?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation (it does not include a shockwave session). Shockwave sessions are separate, and coverage varies; they are often out of pocket. Our team will walk you through exact costs before you begin, so there are no surprises. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation (it does not include a shockwave session). Shockwave sessions are separate, and coverage varies; they are often out of pocket. Our team will walk you through exact costs before you begin, so there are no surprises. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
      { q: 'Can I combine it with my other care?', a: 'Yes, and we usually do. Shockwave pairs well with chiropractic adjustments, laser therapy, PEMF, spinal traction and nutritional support to reduce inflammation while the tissue rebuilds.' },
    ],
  },
  contactTitle: 'Questions about shockwave therapy? We’ll tell you honestly if it’s right for you.',
};
