import { credentialSchema } from './credentials';
// Practice facts used across the site. Change them here once.
export const site = {
  name: 'OC Integrative Health',
  doctor: 'Dr. Greg Olsen, D.C.',
  since: '1994', // in practice in Lake Forest since
  phone: '(949) 859-5192',
  phoneHref: 'tel:9498595192',
  // "Text us" (phones and tablets only): opens the visitor's own messaging app addressed to the office's
  // text-enabled number, with a starter message. Their text lands in Adit's text inbox as a two-way
  // conversation, and nothing passes through the website.
  smsHref: `sms:+19498595192?&body=${encodeURIComponent('Hi, I’d like to schedule an appointment.')}`,
  smsOfferHref: `sms:+19498595192?&body=${encodeURIComponent('Hi, I’d like to schedule my $99 New Patient exam.')}`,
  smsGazelleHref: `sms:+19498595192?&body=${encodeURIComponent('Hi, I’d like to ask about the Gazelle chair.')}`, // pelvic floor landing page
  bookingUrl: 'https://booking.adit.com/cc622bee-0c84-4144-b08d-8ff955b2ab2d',
  address: {
    street: '22691 Lambert St #503',
    city: 'Lake Forest',
    region: 'CA',
    zip: '92630',
  },
  mapUrl: 'https://maps.google.com/?q=22691+Lambert+St+%23503+Lake+Forest+CA+92630',
  // Office hours, confirmed by the owner Dec 14 2026 (the Google Business Profile still shows older hours and
  // needs updating). Keep `hours` (footer, contact page) and `hoursSchema` (read by Google) in sync.
  hours: [
    { days: 'Mon–Fri', time: '8:30–5:00' },
    { days: 'Sat–Sun', time: 'Closed' },
  ],
  hoursSchema: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '17:00' },
  ],
  // Profiles that should be linked to the practice in search results
  // (Google Business Profile, Facebook, Instagram, YouTube...). Add the real URLs.
  googleProfileUrl: 'https://share.google/eV9DBW3V4Ey69nqGn',
  // As Google shows it on the Business Profile. Update the count now and then
  // (Dec 8 2026 Takeout export: 129 reviews). Shown on the page only, never as
  // review markup (Google ignores self-published star ratings).
  googleRating: { value: '5.0', count: 129 },
  instagramUrl: 'https://www.instagram.com/askdrolsen/',
  sameAs: [
    'https://www.google.com/search?kgmid=/g/1tfdz4l3', // Google Business Profile
    'https://www.instagram.com/askdrolsen/',
  ] as string[],
};

const ORIGIN = 'https://www.askdrolsen.com';
export const ids = {
  practice: `${ORIGIN}/#practice`,
  doctor: `${ORIGIN}/#dr-greg-olsen`,
  website: `${ORIGIN}/#website`,
};

/** Structured data describing the practice, Dr. Olsen and the website.
 *  Added to every page by Base.astro; pages reference these by @id. */
export const siteSchema = [
  {
    '@type': ['MedicalBusiness', 'Chiropractor'],
    '@id': ids.practice,
    name: site.name,
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/images/ocih-logo.png`,
    image: `${ORIGIN}/images/og-default.jpg`,
    telephone: '+1-949-859-5192',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.zip,
      addressCountry: 'US',
    },
    areaServed: ['Lake Forest, CA', 'Orange County, CA'],
    openingHoursSpecification: site.hoursSchema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    medicalSpecialty: ['Chiropractic', 'Functional Medicine', 'Functional Neurology', 'Integrative Medicine'],
    founder: { '@id': ids.doctor },
    employee: { '@id': ids.doctor },
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  },
  {
    '@type': 'Person',
    '@id': ids.doctor,
    name: 'Greg Olsen',
    honorificPrefix: 'Dr.',
    honorificSuffix: 'D.C.',
    jobTitle: 'Doctor of Chiropractic',
    image: `${ORIGIN}/images/dr-greg-olsen-portrait-office.webp`,
    url: `${ORIGIN}/dr-greg-olsen/`,
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Los Angeles College of Chiropractic' },
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'Doctor of Chiropractic', credentialCategory: 'degree', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Los Angeles College of Chiropractic' } },
      ...credentialSchema,
    ],
    award: ['American Chiropractic Association Outstanding Senior Award (1994)', 'Delta Sigma Honorary Scholastic Society of the Healing Arts (1994)', 'Sigma Chi Psi National Professional Honorary Society (1991)'],
    memberOf: [{ '@type': 'Organization', name: 'California Chiropractic Association' }],
    knowsAbout: ['Functional Medicine', 'Functional Neurology', 'Chiropractic', 'Applied Kinesiology', 'Integrative Medicine', 'Brain Health', 'Cranial Facial Release', 'Neurofeedback'],
    worksFor: { '@id': ids.practice },
    address: { '@type': 'PostalAddress', addressLocality: site.address.city, addressRegion: site.address.region, addressCountry: 'US' },
  },
  {
    '@type': 'WebSite',
    '@id': ids.website,
    name: site.name,
    url: `${ORIGIN}/`,
    publisher: { '@id': ids.practice },
  },
];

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
      { label: 'Health Blog', href: '/blog/' },
    ],
  },
  {
    label: 'Integrative Care',
    links: [
      { label: 'Integrative Health', href: '/integrative-health/' },
      { label: 'Functional Neurology', href: '/functional-neurology/' },
      { label: 'Functional Nutrition', href: '/functional-nutrition/' },
      { label: 'Functional Medicine', href: '/functional-medicine/' },
      { label: 'Chiropractic Care', href: '/chiropractor/' },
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
      { label: 'PEMF Therapy', href: '/pemf/' },
      { label: 'Biofeedback / Neurofeedback', href: '/neurofeedback-biofeedback/' },
      { label: 'Brain-Based Therapy', href: '/brain-based-therapy/' },
      { label: 'Laser Therapy', href: '/laser-therapy/' },
      { label: 'Cranial Facial Release', href: '/cranial-facial-release/' },
      { label: 'Spinal Traction Therapy', href: '/spinal-traction-therapy/' },
      { label: 'Pelvic Floor Therapy', href: '/pelvic-floor-therapy/' },
      { label: 'Root Cause Lab Testing', href: '/root-cause-lab-testing/' },
      { label: 'Stress Response Evaluation', href: '/stress-response-evaluation/' },
      { label: 'Brain Tap Therapy', href: '/braintap-therapy/' },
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
      { label: 'Insurance and Payment', href: '/insurance/' },
      { label: 'Patient Forms', href: '/patient-forms/' },
    ],
  },
];
