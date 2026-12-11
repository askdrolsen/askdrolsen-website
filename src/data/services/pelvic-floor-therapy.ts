import type { Service } from './types';
import { site } from '../site';

// Facts from the current askdrolsen.com Pelvic Floor Therapy page (non-surgical, non-invasive; bladder
// leaks with coughing, sneezing, laughing or exercise; urges; nighttime urination; causes: pregnancy and
// childbirth, aging, hormonal changes, straining or heavy lifting, previous pelvic surgery; stress and
// urge incontinence; sessions (owner Dec 11: about 22 minutes); not painful; fully clothed; plans vary) and Dr. Olsen's
// blog post "The Hidden Reality of Losing Bladder Control" (Sept 2026: the Gazelle Chair; control
// depends on timing and the nervous system, not only strength; why Kegels alone often fall short;
// neuromuscular re-education while you sit). Owner confirmed (Dec 11): exclusive Gazelle provider in
// Orange County; men are treated too; sessions depend on the person. Left out, unconfirmed: FDA clearance, "44+ studies", "75%+ lasting at 12 months", "up to 4 inches deep", and the
// other draft's extra conditions (prolapse, sexual dysfunction, post-prostate surgery, hemorrhoids).
// Gazelle's own page template (Sept 2026, shared by owner Dec 11): safety list, what it feels like,
// 22-minute sessions, self-pay, options compared; FDA line verified Dec 11 on openFDA: K973096 = Neotonus Model 1000
// Muscle Stimulator System (the original ExMI chair), cleared 1998-06-12, product code KPI (non-implantable
// stimulator for incontinence). No clearance under the Gazelle or Bedrock name, so the page says Gazelle is
// built on ExMI "according to its maker". Studies checked on PubMed: Galloway 1999 Urology (PMID 10367836)
// and Weber-Rajek 2020 BioMed Res Int (PMID 32016111) as cited; Fujishiro 2000 is in J Urol, not Urology,
// and tested sacral-root stimulation, not the chair, so it is not cited.
// Moved to Services (owner, Dec 11). No pelvic floor reviews yet, so the reviews are about how
// Dr. Olsen listens, and are labelled that way.
export const pelvicFloorTherapy: Service = {
  slug: 'pelvic-floor-therapy',
  name: 'Pelvic Floor Therapy',
  meta: {
    title: 'Gazelle Pelvic Floor Therapy in Lake Forest, CA | OC Integrative Health',
    description:
      'Non-surgical pelvic floor therapy with the Gazelle Chair in Lake Forest, CA, the only Gazelle provider in Orange County: for bladder leaks and urgency, fully clothed.',
  },
  hero: {
    h1: 'Gazelle Pelvic Floor Therapy in Lake Forest, CA',
    hook: 'Leaking when you laugh, sneeze or exercise? It’s common, but it’s not something you have to live with, and you don’t need surgery to treat it.',
    lede: 'A non-surgical, non-invasive treatment for bladder leaks and pelvic floor weakness.',
    // Manufacturer's photo (Bedrock Bioscience), used with permission (owner, Dec 11); keep its credit line.
    image: {
      src: '/images/pelvic-floor-gazelle-chair.webp',
      alt: 'The Gazelle pelvic floor therapy chair and its control unit',
      width: 1080,
      height: 1350,
      ratio: '1080 / 1350', // uncropped portrait
    },
    facts: [
      { value: 'Non-surgical', label: 'No recovery time; back to your day' },
      { value: 'Fully clothed', label: 'Nothing to undress, nothing internal' },
      { value: 'FDA-cleared technology', label: 'Built on ExMI, cleared for incontinence' },
      { value: 'OC exclusive', label: 'The only Gazelle provider in Orange County' },
    ],
  },
  // Everyday moments from Dr. Olsen's blog post; idea of naming the embarrassment and "just do Kegels"
  // from pelvicsanity.com (owner's suggestion), in our own words.
  signs: {
    // No eyebrow (owner): lets the heading stand out.
    title: 'You don’t have to suffer with leakage anymore',
    intro: 'Bladder leaks are common, but they aren’t normal, and they aren’t something you have to live with. **They can leave you frustrated, embarrassed or brushed off.** Many people quietly work around them for years, give up things they love, or are told to “just do Kegels.” Does any of this sound familiar?',
    items: [
      'You cross your legs before you laugh, cough or sneeze',
      'You look for the restroom as soon as you walk in somewhere',
      'You’ve stopped running, jumping or lifting because of leaks',
      'You wear pads or dark clothes, just in case',
      'You were told it’s normal after having kids or with age',
      'You’ve tried Kegels and nothing changed',
    ],
  },
  about: {
    eyebrow: 'The solution',
    title: 'Meet the Gazelle Chair',
    paragraphs: [
      'The Gazelle Chair is a non-surgical treatment for bladder leaks, built on **FDA-cleared ExMI technology**: the magnetic pelvic floor technology the FDA first cleared for urinary incontinence in 1998. You sit fully clothed, with nothing internal, for about 22 minutes while it delivers thousands of deep pelvic floor contractions, far more and far stronger than you could ever do on your own. We are **the only Gazelle provider in Orange County**.',
      'Your pelvic floor is a hammock of muscles that supports your bladder. Pregnancy, childbirth, aging, hormonal changes, heavy lifting or past surgery can weaken it. But **control is not only about strength**: when you cough, laugh or lift, your nervous system has to fire those muscles in a split second. If that signal is slow, a strong muscle still reacts too late, which is why endless Kegels often don’t fix the problem. The Gazelle Chair is designed to **strengthen the muscles and retrain that timing**.',
      'That nervous system side is where Dr. Olsen’s **extensive postgraduate training in functional neurology** comes in, so your care looks at more than the muscle. And because the pelvic floor is part of your core, it can be the missing piece in low back, hip or tailbone pain too; as a chiropractor, he looks at both together.',
    ],
    // No photo of a patient on this page (owner, Dec 11): it could suggest that person is being treated for incontinence.
    // Manufacturer's image (Bedrock Bioscience), shared by the owner Dec 11 like the hero photo; credit kept.
    image: {
      src: '/images/pelvic-floor-gazelle-chair-field.webp',
      alt: 'Illustration of the Gazelle chair, with a glowing field rising from the seat to show where the stimulation works',
      width: 1366,
      height: 768,
      ratio: '1366 / 768',
      whole: true, // never crop: keeps the maker's credit line visible
    },
    sideCenter: true, // owner: the image looked stranded at the top on desktop
    compare: {
      left: { label: 'Kegels on your own', question: 'How hard can you squeeze?', body: 'Hard to do correctly, easy to stop doing, and strength alone may not fix muscles that react too late.' },
      right: { label: 'The Gazelle Chair here', question: 'Do the muscles fire when you need them?', body: 'The chair does the work, aiming at both strength and timing, and Dr. Olsen checks the nervous system side.' },
    },
  },
  // Benefit over feature (owner): what the patient gets back, worded as aims, not promises.
  benefits: {
    eyebrow: 'What it can give you back',
    title: 'Stop planning your life around leaks',
    items: [
      { title: 'Laugh, sneeze and move without bracing', body: 'Stronger pelvic floor muscles that react on time are what keep you dry when pressure hits.' },
      { title: 'Get back to what you gave up', body: 'Running, tennis, lifting, a long day out. The goal is to stop working around your bladder.' },
      { title: 'Fewer urgent dashes and nights up', body: 'Better control can mean fewer sudden trips to the bathroom, day and night.' },
      { title: 'No surgery, no recovery', body: 'Sit fully clothed for about 22 minutes, then go straight back to your day.' },
    ],
  },
  steps: {
    eyebrow: 'What to expect',
    title: 'How pelvic floor therapy works',
    items: [
      { title: 'Consultation & exam', body: 'A comprehensive first visit to see whether this treatment is right and safe for you.' },
      { title: 'Sit back, fully clothed', body: 'About 22 minutes: two 10-minute rounds with a short rest.' },
      { title: 'A series of sessions', body: 'Your plan depends on your symptoms and how you respond.' },
      { title: 'Re-check', body: 'Dr. Olsen checks your progress and adjusts the plan.' },
    ],
  },
  conditions: {
    eyebrow: 'Who it helps',
    title: 'Who we see for pelvic floor therapy',
    intro: 'For women and men, especially if you’ve been told leaks are just something to live with.',
    items: [
      'Leaks when you cough, sneeze or laugh',
      'Leaks during exercise or lifting',
      'Sudden, strong urges to urinate',
      'Waking at night to use the bathroom',
      'Stress and urge incontinence',
      'Weakness after pregnancy and childbirth',
      'Weakness with age or hormonal changes',
      'Weakness after pelvic surgery',
      'Low back, hip or tailbone pain that may involve the pelvic floor',
    ],
    note: 'Not sure whether pelvic floor therapy is a fit for you? Call or text the office and we will tell you straight.',
  },
  reviewsTitle: 'Patients who finally felt heard.',
  reviews: [
    {
      quote: 'Unlike other doctors the very first time we met he did not promise healing or cure. He said that he’s gonna listen and decide if he will be able to help or not! Dr. Olsen‘s office is a warm, welcoming place where you feel truly heard!',
      name: 'Shivanayaki S.',
      source: 'Google review',
    },
    {
      quote: 'Dr. Olsen has been able to find things that were brushed off or not considered by other doctors that had helped to improve my health.',
      name: 'Dejah B.',
      source: 'Google review',
    },
    {
      quote: 'A lot of people always say they dread going to a Doctors office, I look forward to going to Dr. Olsen’s office. Thank you for caring.',
      name: 'Steve L.',
      source: 'Google review',
    },
  ],
  offerQuote: {
    quote: 'Dr. Olsen really cares about your well-being and health… he has a commonsense approach to health.',
    name: 'Jack T.',
    source: 'Google review',
  },
  related: {
    title: 'Often paired with pelvic floor therapy',
    items: [
      { label: 'Functional Neurology', href: '/functional-neurology/', body: 'Helps your brain and nervous system work better.' },
      { label: 'PEMF Therapy', href: '/pemf/', body: 'Gentle magnetic pulses that support your body’s own healing.' },
      { label: 'Chiropractic Care', href: '/chiropractor/', body: 'Restores joint and spinal mechanics so your body can heal.' },
      { label: 'Functional Medicine', href: '/functional-medicine/', body: 'Finds the root causes behind symptoms, from gut to hormones.' },
    ],
  },
  faqs: {
    title: 'Common questions about pelvic floor therapy',
    items: [
      { q: 'What does it feel like? Is it painful?', a: 'It isn’t painful. You feel tingling and a rhythmic tightening of your pelvic floor, and hear a steady tapping as the pulses fire. The intensity is set to your comfort. Some people feel mild soreness afterward, like after a workout, and there is no downtime.' },
      { q: 'Do I have to undress?', a: 'No. You stay fully clothed the whole time and simply sit in the chair.' },
      { q: 'Is it for men too?', a: 'Yes. Men and women both have a pelvic floor, and both can have leaks or urgency. Pelvic floor therapy works the same way for both.' },
      { q: 'How long is a session, and how many will I need?', a: 'Sessions take about 22 minutes: two 10-minute rounds with a 2-minute rest. The number you need depends on the person: your symptoms and how your body responds. Dr. Olsen gives you a specific recommendation after your exam.' },
      { q: 'I already do Kegels. Why would this help?', a: 'Kegels are hard to do correctly and build strength, but bladder control also depends on how fast the muscles respond when you cough, laugh or lift. The chair works the whole pelvic floor and is designed to help with that timing, and Dr. Olsen looks at the nervous system side as well.' },
      { q: 'Who should not use it?', a: 'Because the chair uses a magnetic field, it isn’t used if you are pregnant; have a pacemaker, defibrillator, spinal stimulator or other implanted electronic device; have a copper or other metal IUD; have metal implants that aren’t titanium; have atrial fibrillation; or have an active pelvic cancer. Tell us about any implant or device, even if you aren’t sure what it is made of.' },
      { q: 'What are the types of bladder leakage?', a: 'Stress incontinence is leaking when pressure hits your bladder: a cough, sneeze, laugh, jump or lift. Urge incontinence is a sudden, strong need to go that you can’t always hold; when it happens often, day and night, it is also called overactive bladder. Mixed incontinence is both. Pelvic floor therapy is used for all three.' },
      {
        q: 'Where can I get Gazelle treatment in Orange County?',
        a: `At OC Integrative Health, ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.zip}. We are the only Gazelle provider in Orange County. Call or text ${site.phone} to schedule.`,
      },
      { q: 'Is it FDA-cleared?', a: 'Gazelle is built on ExMI (extracorporeal magnetic innervation), according to its maker. The original ExMI chair was cleared by the FDA in 1998 for urinary incontinence (510(k) K973096). Magnetic pelvic floor stimulation has been studied since the late 1990s, including a 2020 randomized trial in women with stress incontinence. Results vary from person to person.' },
      { q: 'How does it compare with other options?', a: 'Pads manage leaks but don’t treat the cause. Kegels are free but hard to do correctly and take daily effort. Medication can calm urgency but doesn’t build muscle. Surgery means anesthesia and recovery time. Pelvic floor physical therapy offers hands-on guidance and can be used alongside the chair. The chair works the muscles for you, fully clothed, over a series of sessions.' },
      { q: 'Is it right for me?', a: 'Your first visit is a comprehensive consultation and exam. Dr. Olsen reviews your symptoms and health history and tells you honestly whether this treatment fits your case.' },
      {
        q: 'What does it cost?',
        a: 'Your first visit is the $99 New Patient Consultation & Exam. Pelvic floor therapy sessions are separate and self-pay. Our team will walk you through exact costs before you begin. See our insurance and payment page for details.',
        html: 'Your first visit is the $99 New Patient Consultation & Exam. Pelvic floor therapy sessions are separate and self-pay. Our team will walk you through exact costs before you begin. See our <a href="/insurance/">insurance and payment page</a> for details.',
      },
    ],
  },
  contactTitle: 'Questions about pelvic floor therapy? We’ll tell you honestly if it’s right for you.',
};
