import type { Service } from './types';

// Facts from the current askdrolsen.com Spinal Traction page (decompression on a motorized traction
// table, its condition list, "nonsurgical and painless", "elongated and relaxed", combined with diet and
// exercise). The other site draft's "20 to 30-minute session", "16 structural issues" and "draws herniated
// disc material back into place" are not used until Dr. Olsen confirms them (DECISIONS.md).
export const traction: Service = {
  slug: 'spinal-traction-therapy',
  name: 'Spinal Traction Therapy',
  meta: {
    title: 'Spinal Traction & Decompression in Lake Forest, CA | OC Integrative Health',
    description:
      'Gentle, non-surgical spinal traction (decompression) in Lake Forest, CA with Dr. Greg Olsen, D.C. for back and neck pain, sciatica and bulging or herniated discs.',
  },
  hero: {
    h1: 'Spinal Traction Therapy in Lake Forest, CA',
    hook: 'Back pain, neck pain or sciatica that won’t let up? Gentle spinal traction takes pressure off your discs and nerves, so you can move and sleep without pain, and without surgery.',
    lede:
      'Spinal traction, also called spinal decompression, gently stretches the spine on a motorized table to relieve pressure on the discs and the nerves around them. Dr. Olsen makes it one part of a single, coordinated plan, alongside chiropractic care, laser, PEMF and nutrition when your case calls for it.',
    image: {
      src: '/images/library/spinal-traction-session.webp',
      alt: 'A patient relaxing during cervical spinal traction at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 1357,
      ratio: '1200 / 1357', // uncropped portrait
    },
    facts: [
      { value: 'Non-surgical', label: 'No injections, incisions or medication' },
      { value: 'Gentle', label: 'Most people find it relaxing' },
      { value: 'Neck & back', label: 'Cervical and lumbar traction' },
      { value: 'Since 1994', label: 'Serving Orange County' },
    ],
    // Owner (Dec 10): lead with this review; the photo moves to "What it is".
    feature: {
      label: 'A patient’s story',
      quote: 'They saw I had bulging discs from L2-3-4-5-6 with Stenosis, also I had numbness in my foot calf & thigh for 56 weeks, so I went to Dr Olsen, he was able to mend me back to health… & got all the feeling back in all 3 areas that was numb, my Dr’s were shocked.',
      name: 'Shawn D.',
      source: 'Google review',
    },
  },
  about: {
    eyebrow: 'What it is',
    title: 'What is spinal traction therapy?',
    paragraphs: [
      'Spinal traction is a gentle, non-surgical way to take pressure off painful discs and pinched nerves, and many patients find relief from back pain, neck pain and sciatica they’ve had for months or years. A motorized table slowly stretches and relaxes the spine, creating space between the vertebrae.',
      'With age, injury or years of sitting and lifting, the discs between your vertebrae can bulge, herniate or wear down. That can press on nearby nerves and cause pain, stiffness, and numbness or tingling down an arm or leg. Traction is designed to relieve that pressure and let water, oxygen and nutrients back into the discs so they can heal.',
      'At OC Integrative Health, Dr. Olsen combines traction with chiropractic care, laser, PEMF, exercises and nutrition, so your spine gets relief now and the support to stay that way.',
    ],
    image: {
      src: '/images/library/spinal-traction-session.webp',
      alt: 'A patient relaxing during cervical spinal traction at OC Integrative Health in Lake Forest, CA',
      width: 1200,
      height: 1357,
      ratio: '1200 / 1357', // uncropped portrait
    },
    note: {
      title: 'Relaxing, not intimidating',
      body: 'You lie comfortably on a padded table while it gently stretches and releases. Most people feel taller and looser afterward, and some even doze off.',
    },
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How a session works',
    items: [
      { title: 'We find the real source', body: 'Your first visit is the $99 New Patient Consultation & Exam. Dr. Olsen evaluates your spine, posture and nerve function to see whether traction is right for you, and where.' },
      { title: 'Settle in comfortably', body: 'You lie on the traction table, and padded straps gently hold your neck or lower back in position.' },
      { title: 'A gentle stretch and release', body: 'The table slowly pulls and relaxes in cycles, set to your comfort, so the muscles stay relaxed while the spine decompresses.' },
      { title: 'Each visit builds on the last', body: 'Traction is often paired with chiropractic care, laser or PEMF, plus simple exercises to help the relief last.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Conditions we treat with spinal traction',
    intro: 'Most often used for pain that comes from the discs and nerves of the neck and lower back.',
    items: [
      'Lower back pain',
      'Neck pain',
      'Sciatica',
      'Bulging or herniated discs',
      'Degenerative disc disease',
      'Pinched nerves',
      'Worn spinal joints (facet syndrome)',
      'Numbness or tingling in the arms or legs',
    ],
    note: 'Not sure whether your issue is a fit? Call or text the office and we will tell you straight.',
  },
  benefits: {
    eyebrow: 'Why traction',
    title: 'Why patients choose traction before surgery',
    items: [
      { title: 'Relief without surgery', body: 'A conservative option worth trying first: no incisions, no anesthesia and no recovery time.' },
      { title: 'Takes pressure off the nerve', body: 'Creating space in the spine can ease the pain, numbness and tingling that come from a pinched nerve.' },
      { title: 'Helps discs heal', body: 'Decompression is designed to draw water and nutrients back into worn or bulging discs.' },
      { title: 'Part of a whole-person plan', body: 'Paired with adjustments, laser and exercises, so the relief lasts.' },
    ],
  },
  reviews: [
    {
      quote: 'After my accident I was experiencing pain from my neck down to my lower back… after having seen Dr. Olsen for only three visits I was already feeling 85% better. After one month the full range of motion in my neck recovered.',
      name: 'Emily K.',
      source: 'Google review',
    },
    {
      quote: 'I’ve suffered with low back and sciatica pain for more than 10 years… We have been working together for about two months and his treatments have changed my life. The chronic pain that I’ve lived with for so long is almost gone and I am enjoying life again!',
      name: 'Robbie W.',
      source: 'Google review',
    },
    {
      quote: 'After dealing with a pinch nerve in my neck and shoulder for a month… I have been going to Dr. Olsen for the last six weeks and feel that I am on the road to recovery as my pain and discomfort are getting better each day.',
      name: 'Steve R.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'If you’re experiencing any physical pain or considering back or joint surgery, I urge you to make an appointment with Dr. Olsen.',
    name: 'Robbie W.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with traction',
    items: [
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics so the relief holds.' },
      { label: 'Laser Therapy', href: '/laser-therapy/', body: 'Light energy that calms inflammation and supports repair.' },
      { label: 'PEMF Therapy', href: '/pemf/', body: 'Pulsed magnetic fields that support circulation and recovery.' },
      { label: 'Shockwave Therapy', href: '/shockwave-therapy/', body: 'Sound waves that restart healing in stubborn, chronic injuries.' },
    ],
  },
  faqs: {
    title: 'Common questions about spinal traction',
    items: [
      { q: 'Does spinal traction hurt?', a: 'No. Most people find it relaxing. You feel a slow, gentle stretch and release, and the force is set to your comfort. If anything feels off, we adjust it right away.' },
      { q: 'Is it the same as spinal decompression?', a: 'Yes. Spinal traction and non-surgical spinal decompression describe the same idea: gently stretching the spine to take pressure off the discs and nerves. Surgical “decompression” (such as a laminectomy or microdiscectomy) is a different thing entirely.' },
      { q: 'Can it help my neck as well as my lower back?', a: 'Yes. We use cervical traction for the neck and lumbar traction for the lower back and sciatica. Dr. Olsen decides which your case needs during your exam.' },
      { q: 'How many sessions will I need?', a: 'It depends on what is causing your pain and how long you have had it. Many patients come for a series of visits over several weeks. Dr. Olsen will give you a specific recommendation after your evaluation, and he will not stretch treatment out longer than your case calls for.' },
      { q: 'Is there anyone who shouldn’t have it?', a: 'Traction is not right for everyone. It is usually avoided with spinal fractures or tumors, severe osteoporosis, certain spinal surgeries or hardware, and during pregnancy. We review your full history and imaging first.' },
      {
        q: 'What does it cost, and is it covered by insurance?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation. Traction sessions are separate, and coverage varies. Our team will walk you through exact costs before you begin, so there are no surprises. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam, a comprehensive evaluation. Traction sessions are separate, and coverage varies. Our team will walk you through exact costs before you begin, so there are no surprises. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about spinal traction? We’ll tell you honestly if it’s right for you.',
};
