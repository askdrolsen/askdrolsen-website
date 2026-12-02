// Practice facts used across the site. Change them here once.
export const site = {
  name: 'OC Integrative Health',
  doctor: 'Dr. Greg Olsen, D.C.',
  phone: '(949) 859-5192',
  phoneHref: 'tel:9498595192',
  bookingUrl: 'https://booking.adit.com/cc622bee-0c84-4144-b08d-8ff955b2ab2d',
  address: {
    street: '22691 Lambert St #503',
    city: 'Lake Forest',
    region: 'CA',
    zip: '92630',
  },
  mapUrl: 'https://maps.google.com/?q=22691+Lambert+St+%23503+Lake+Forest+CA+92630',
  // TODO: confirm current office hours before launch.
  hours: [
    { days: 'Mon, Wed, Fri', time: '8:30–5:30' },
    { days: 'Tue, Thu', time: '8:30–5:00' },
    { days: 'Sat–Sun', time: 'Closed' },
  ],
};

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };

// The new sitemap. Pages not built yet will 404 until they exist.
export const nav: NavGroup[] = [
  {
    label: 'About',
    links: [
      { label: 'Our Approach', href: '/our-approach/' },
      { label: 'New Patient Experience', href: '/new-patient-experience/' },
      { label: 'Meet Dr. Greg Olsen', href: '/dr-greg-olsen/' },
    ],
  },
  {
    label: 'Integrative Care',
    links: [
      { label: 'Functional Neurology', href: '/functional-neurology/' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/' },
      { label: 'Functional Medicine', href: '/functional-medicine/' },
      { label: 'Chiropractic Care', href: '/chiropractic-care/' },
      { label: 'Pelvic Floor Therapy', href: '/pelvic-floor-therapy/' },
    ],
  },
  {
    label: 'Conditions',
    links: [
      { label: 'Cognitive Decline', href: '/cognitive-decline/' },
      { label: 'Thyroid Transformation', href: '/thyroid-transformation/' },
      { label: 'Peripheral Neuropathy', href: '/peripheral-neuropathy/' },
      { label: 'Chronic Pain', href: '/chronic-pain/' },
      { label: 'Concussion', href: '/concussion-care/' },
      { label: 'Vertigo & Dizziness', href: '/vertigo-dizziness/' },
    ],
  },
  {
    label: 'Services',
    links: [
      { label: 'PEMF Therapy', href: '/pemf-therapy/' },
      { label: 'Biofeedback / Neurofeedback', href: '/biofeedback-neurofeedback/' },
      { label: 'Laser Therapy', href: '/laser-therapy/' },
      { label: 'Cranial Facial Release', href: '/cranial-facial-release/' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/' },
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/' },
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' },
      { label: 'Brain Tap Therapy', href: '/brain-tap-therapy/' },
      { label: 'Carotid Ultrasound', href: '/carotid-ultrasound/' },
      { label: 'Shockwave Therapy', href: '/shockwave-therapy/' },
    ],
  },
  {
    label: 'Patients’ Talk',
    links: [
      { label: 'Online Reviews', href: '/reviews/' },
      { label: 'Video Testimonials', href: '/video-testimonials/' },
      { label: 'Written Testimonials', href: '/written-testimonials/' },
    ],
  },
  {
    label: 'Contact',
    links: [
      { label: 'Schedule an Appointment', href: '/contact-us/' },
      { label: 'Insurance and Payment', href: '/insurance-payment/' },
      { label: 'Patient Forms', href: '/patient-forms/' },
    ],
  },
];
