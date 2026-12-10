import type { Service } from './types';

// Facts from the current askdrolsen.com Laser Therapy page (low-level / cold laser, infrared light,
// 30 seconds to several minutes per area, its condition list). Its unsourced claims (Harvard, NASA,
// "70 countries", "one of the top in California") are left out. Photos: Google Business Profile export. Session count and length per visit
// are open questions for Dr. Olsen (DECISIONS.md).
export const laser: Service = {
  slug: 'laser-therapy',
  name: 'Laser Therapy',
  meta: {
    title: 'Laser Therapy in Lake Forest, CA | OC Integrative Health',
    description:
      'Painless, drug-free low-level (cold) laser therapy in Lake Forest, CA with Dr. Greg Olsen, D.C. for sports injuries, joint, back and neck pain and inflammation.',
  },
  hero: {
    h1: 'Laser Therapy in Lake Forest, CA',
    hook: 'Sore joints, an injury that’s slow to heal, or pain that keeps coming back? Laser therapy can help calm inflammation and ease pain while your body heals, without pills, needles or downtime.',
    lede:
      'Low-level laser therapy uses gentle light energy to help injured tissue repair itself. Dr. Olsen makes it one part of a single, coordinated plan, alongside chiropractic care, shockwave, PEMF and nutrition when your case calls for it.',
    image: {
      src: '/images/laser-therapy-head-red-light.webp',
      alt: 'A patient relaxing under a hands-free laser therapy head at OC Integrative Health in Lake Forest, CA',
      width: 494,
      height: 468,
      ratio: '494 / 468', // uncropped
    },
    facts: [
      { value: 'Painless', label: 'Most people feel little or nothing' },
      { value: 'Drug-free', label: 'No medication, needles or surgery' },
      { value: 'No downtime', label: 'Back to your day right after' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is laser therapy?',
    paragraphs: [
      'Laser therapy is a gentle, non-invasive way to support healing, and many patients find it eases pain and inflammation that rest and medication haven’t fixed. Specific wavelengths of light pass through the skin into the injured area, where your cells absorb the light energy.',
      'It is also called low-level laser therapy (LLLT), cold laser or photobiomodulation. When cells absorb the light, it sets off a chain of events that helps calm inflammation, ease pain and support damaged nerves and soft tissue as they recover.',
      'For stubborn injuries, Dr. Olsen often pairs laser with shockwave therapy. Laser helps calm pain and inflammation, while shockwave restarts the healing response in tissue that has stalled. Together with chiropractic care and nutrition, the tissue heals and the reason it was injured gets addressed too.',
    ],
    image: {
      src: '/images/laser-therapy-body-heads.webp',
      alt: 'Laser therapy heads positioned over a patient’s abdomen during a session',
      width: 508,
      height: 490,
      ratio: '508 / 490', // uncropped
    },
    note: {
      title: 'Quick, gentle and easy to fit in',
      body: 'The laser is held over each area for anywhere from 30 seconds to a few minutes. Most people feel little or nothing, and you go straight back to your day.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How a session works',
    items: [
      { title: 'We find the real source', body: 'Your first visit is the $99 New Patient Consultation & Exam. Dr. Olsen evaluates movement, muscle response and the injured area to pinpoint where the pain and inflammation are coming from.' },
      { title: 'A treatment set for you', body: 'The laser settings are chosen for your injury, whether it is deep in a joint or closer to the surface, like an irritated nerve.' },
      { title: 'Gentle light, no downtime', body: 'The laser is held over the area for 30 seconds to a few minutes. You may feel a soothing warmth, or nothing at all, and you go straight back to your day.' },
      { title: 'Each visit builds on the last', body: 'Many patients notice less pain and easier movement as visits add up, while the tissue continues to repair between sessions.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we treat with laser',
    intro: 'Most often used for pain and inflammation in muscles, tendons, joints and nerves.',
    items: [
      'Sports injuries',
      'Back pain',
      'Neck pain',
      'Knee pain',
      'Arthritis',
      'Tendinitis',
      'Carpal tunnel syndrome',
      'Fibromyalgia',
    ],
    note: 'Not sure whether your issue is a fit? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'How it helps',
    title: 'How laser therapy helps you heal',
    intro: 'Injured cells absorb the light energy. Research suggests that can help in four ways:',
    items: [
      { title: 'Calms inflammation', body: 'Helps bring down swelling and inflammation, so the area hurts less and can start to heal.' },
      { title: 'Eases pain', body: 'Can help calm irritated nerves and pain signals, without medication.' },
      { title: 'Supports healing', body: 'Stimulates the cells involved in repairing tendons, ligaments and muscle, alongside the rest of your care.' },
      { title: 'Improves blood flow', body: 'More circulation brings oxygen and nutrients to the injured area, which helps recovery along.' },
    ],
  },
  reviews: [
    {
      quote: 'I am a competitive athlete who competes in mixed martial arts. Which unfortunately means I get injured frequently. From brain injuries, to shoulders, to back, to legs, Dr. Olsen has helped me recover my entire body and keep me performing in peak condition.',
      name: 'Khali B.',
      source: 'Google review',
    },
    {
      quote: 'I thought I tore my shoulder but I went in… after the first visit I felt 90% better! After my second visit I felt 100%.',
      name: 'Lulu J.',
      source: 'Google review',
    },
    {
      quote: 'Having suffered from shoulder pain for years while lifting weights, Dr. Olsen was able to ID the source of this issue and help me work through some solutions to alleviate this pain. And finally after literally decades of experiencing this pain I can now lift weights pain free.',
      name: 'Phillip S.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'He has helped me with knee and hand problems and I have been amazed to find relief after the first visit.',
    name: 'Robin M.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with laser',
    items: [
      { label: 'Shockwave Therapy', href: '/shockwave-therapy/', body: 'Sound waves that restart healing in stubborn, chronic injuries.' },
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics that load injured tissue.' },
      { label: 'PEMF Therapy', href: '/pemf/', body: 'Pulsed magnetic fields that support circulation and recovery.' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/', body: 'Gentle decompression for back and neck pain.' },
    ],
  },
  faqs: {
    title: 'Common questions about laser therapy',
    items: [
      { q: 'Does laser therapy hurt?', a: 'No. Most people feel nothing at all, or a gentle warmth over the area. It is a low-level (“cold”) laser, so it does not cut or burn the skin.' },
      { q: 'How does laser therapy work?', a: 'Specific wavelengths of red and near-infrared light pass through the skin into the injured area. Research suggests your cells absorb that light in their mitochondria, the part of the cell that makes energy, which may support repair. Clinically, laser can help calm inflammation, ease pain and increase local circulation. The approach is called photobiomodulation, and it has been studied for decades, with the strongest evidence for short-term pain relief in conditions such as knee arthritis.' },
      { q: 'How long does it take?', a: 'The laser is held over each area for anywhere from 30 seconds to a few minutes, depending on the injury and how many areas we treat. It is often done in the same visit as your other care.' },
      { q: 'How many sessions will I need?', a: 'It depends on the injury and how long you have had it. Recent injuries usually need fewer visits than long-standing ones. Dr. Olsen will give you a specific recommendation after your evaluation, and he will not stretch treatment out longer than your case calls for.' },
      { q: 'Is it safe?', a: 'Low-level laser therapy is non-invasive and well tolerated. It is not used over the eyes, and we review your full health history first, including pregnancy, cancer history and medications that make you sensitive to light.' },
      { q: 'How is it different from taking pain medication?', a: 'Pain relievers and anti-inflammatories can dull pain for a while, but they do not repair the injured tissue. Laser therapy helps the tissue itself heal, so relief can last. Many patients are able to rely less on medication as they recover; any change to a prescription is a conversation with your prescribing doctor.' },
      {
        q: 'What does it cost, and is it covered by insurance?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation. Laser sessions are separate, and coverage varies. Our team will walk you through exact costs before you begin, so there are no surprises. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation. Laser sessions are separate, and coverage varies. Our team will walk you through exact costs before you begin, so there are no surprises. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
      { q: 'Can I combine it with my other care?', a: 'Yes, and we usually do. Laser pairs well with chiropractic adjustments, shockwave, PEMF, spinal traction and nutritional support.' },
    ],
  },
  contactTitle: 'Questions about laser therapy? We’ll tell you honestly if it’s right for you.',
};
