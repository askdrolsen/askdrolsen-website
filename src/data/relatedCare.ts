// Blog "Related care" box (DESIGN.md section 7, hub-and-spoke linking). Each post's front matter has a
// `topic`; the topic picks two pages: the hub it belongs to (a condition, or the approach) and one
// service or test. Topics were assigned from each post's title (Dec 13); change one in its front matter.

export type CarePage = { label: string; href: string; line: string };

const p: Record<string, CarePage> = {
  chronicPain: { label: 'Chronic Pain', href: '/chronic-pain/', line: 'Find out why your pain won’t go away, and treat the cause.' },
  chiro: { label: 'Chiropractic Care', href: '/chiropractor/', line: 'Care that looks at how your spine, muscles and nerves work together.' },
  traction: { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/', line: 'Gentle, non-surgical decompression for disc and back pain.' },
  neuropathy: { label: 'Peripheral Neuropathy', href: '/peripheral-neuropathy/', line: 'Find why your nerves are misfiring, then help them heal.' },
  pemf: { label: 'PEMF Therapy', href: '/pemf/', line: 'Gentle magnetic pulses to support healing and circulation.' },
  vertigo: { label: 'Vertigo & Dizziness', href: '/vertigo-dizziness/', line: 'Find what’s throwing off your balance, then retrain it.' },
  fneuro: { label: 'Functional Neurology', href: '/functional-neurology/', line: 'Find the part of your nervous system that isn’t working right.' },
  concussion: { label: 'Concussion', href: '/concussion-care/', line: 'Help for headaches, fog and dizziness that hang on after a hit.' },
  bbt: { label: 'Brain-Based Therapy', href: '/brain-based-therapy/', line: 'Targeted care to rebalance how your brain is firing.' },
  cognitive: { label: 'Cognitive Decline', href: '/cognitive-decline/', line: 'Find what’s wearing on your memory, and help protect it.' },
  nfb: { label: 'Neurofeedback & Biofeedback', href: '/neurofeedback-biofeedback/', line: 'Train your brain toward calmer, more focused patterns.' },
  thyroid: { label: 'Thyroid Transformation', href: '/thyroid-transformation/', line: 'Look past a single lab number to why your thyroid is struggling.' },
  labs: { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/', line: 'Testing that shows what’s really driving your symptoms.' },
  fmed: { label: 'Functional Medicine', href: '/functional-medicine/', line: 'Find the why behind fatigue, gut problems and inflammation.' },
  fnut: { label: 'Functional Nutrition', href: '/functional-nutrition/', line: 'Food and supplement plans built around your own testing.' },
  sre: { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/', line: 'See how your nervous system handles stress, and where it gets stuck.' },
  braintap: { label: 'BrainTap', href: '/braintap-therapy/', line: 'Guided relaxation to help you shift out of fight-or-flight.' },
  cfr: { label: 'Cranial Facial Release', href: '/cranial-facial-release/', line: 'Non-surgical help to breathe more freely and ease head pressure.' },
  pelvic: { label: 'Pelvic Floor Therapy', href: '/pelvic-floor-therapy/', line: 'Non-surgical Gazelle Chair treatment for bladder leaks.' },
  carotid: { label: 'Carotid Ultrasound', href: '/carotid-ultrasound/', line: 'See inside your arteries before symptoms start.' },
  approach: { label: 'Our Approach', href: '/our-approach/', line: 'The Circle of Health: six areas Dr. Olsen considers at every exam.' },
  integrative: { label: 'Integrative Health', href: '/integrative-health/', line: 'One doctor, four specialties, one plan built around you.' },
};

export const topics = {
  pain: [p.chronicPain, p.chiro],
  back: [p.chronicPain, p.traction],
  neuropathy: [p.neuropathy, p.pemf],
  vertigo: [p.vertigo, p.fneuro],
  concussion: [p.concussion, p.bbt],
  brain: [p.cognitive, p.nfb],
  nervous: [p.fneuro, p.bbt],
  thyroid: [p.thyroid, p.labs],
  gut: [p.fmed, p.fnut],
  fatigue: [p.fmed, p.labs],
  stress: [p.sre, p.braintap],
  cfr: [p.cfr, p.chiro],
  pelvic: [p.pelvic, p.fneuro],
  heart: [p.carotid, p.fmed],
  general: [p.approach, p.integrative],
} satisfies Record<string, CarePage[]>;

export type Topic = keyof typeof topics;
export const topicNames = Object.keys(topics) as [Topic, ...Topic[]];
