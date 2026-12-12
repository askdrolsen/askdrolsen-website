// Dr. Olsen's training and certifications, from his CV (owner, Dec 12 2026) and the current
// askdrolsen.com bio. Full notes in docs/dr-olsen-credentials.md. Names are written as on the CV;
// `cert: true` marks a certification (used in the Person structured data as hasCredential).

export type Credential = { name: string; org?: string; year?: string; href?: string; cert?: boolean; highlight?: boolean }; // highlight: shown up front on Meet Dr. Olsen
export type CredentialGroup = { title: string; items: Credential[] };

export const credentialGroups: CredentialGroup[] = [
  {
    title: 'Brain and nervous system',
    items: [
      { name: 'Clinical Elite Brain Health Certification', org: 'Amen Clinics', year: '2025', href: '/cognitive-decline/', cert: true, highlight: true },
      { name: 'Montreal Cognitive Assessment (MoCA) Certification', year: '2025', href: '/cognitive-decline/', cert: true, highlight: true },
      { name: 'Certified Brain Based Chiropractic Office', year: '2025', href: '/brain-based-therapy/', cert: true, highlight: true },
      { name: 'Mastering Brain Chemistry', org: 'APEX, University of Bridgeport', year: '2016, 2022' },
      { name: 'Advanced Bio and Neurofeedback Training and Programs', org: 'NeuroInfiniti', year: '2016–2017', href: '/neurofeedback-biofeedback/' },
    ],
  },
  {
    title: 'Functional medicine and lab testing',
    items: [
      { name: 'G6 Certification: Genetic/Methylation Functional Testing', org: 'Optimal Health Systems', year: '2020', href: '/root-cause-lab-testing/', cert: true, highlight: true },
      { name: '6 Steps to Wellness Functional Testing Certification', org: 'Optimal Health Systems', year: '2020', href: '/root-cause-lab-testing/', cert: true },
      { name: 'Mastering the Thyroid Certificate', year: '2016', href: '/thyroid-transformation/', cert: true, highlight: true },
      { name: 'Neuro-Endocrine Imbalances Certification (Assessing, Monitoring and Correcting)', org: 'Sanesco Labs', year: '2011', href: '/stress-response-evaluation/', cert: true },
    ],
  },
  {
    title: 'Chiropractic and applied kinesiology',
    items: [
      { name: 'Professional Applied Kinesiology Certification', org: 'International College of Applied Kinesiology', cert: true, href: '/chiropractor/', highlight: true },
      { name: 'Postgraduate Applied Kinesiology Certification', org: 'International College of Applied Kinesiology', year: '1993', cert: true },
      { name: 'Practical Proficiency Certification', org: 'International College of Applied Kinesiology', year: '1993', cert: true },
      { name: 'Receptor Tonus Method, Certificate of Proficiency', year: '1991', href: '/chronic-pain/', cert: true },
    ],
  },
  {
    title: 'Therapies and sleep',
    items: [
      { name: 'Cranial Facial Release Advanced Certification', year: '2020', href: '/cranial-facial-release/', cert: true, highlight: true },
      { name: 'BioPosture Certified Sleep Specialist', year: '2023', cert: true, highlight: true },
      { name: 'Level 1 PEMF Certified Training', org: 'Pulse Centers', year: '2018', href: '/pemf/' },
      { name: 'Electro-Acuscope', org: 'Institute of Bio-Molecular Education and Research', year: '1988' },
    ],
  },
];

export const education: Credential[] = [
  { name: 'Doctor of Chiropractic, cum laude, Dean’s List honors', org: 'Los Angeles College of Chiropractic', year: '1994' },
  { name: 'Certificate of Internship', org: 'Los Angeles College of Chiropractic', year: '1994' },
  { name: 'National Board of Chiropractic Examiners', year: '1993' },
  { name: 'Supervising Doctor', org: 'Los Angeles College of Chiropractic', year: '1999' },
];

export const honors: Credential[] = [
  { name: 'Outstanding Senior Award', org: 'American Chiropractic Association', year: '1994' },
  { name: 'Excellence in Patient Education and Communication', org: 'Los Angeles College of Chiropractic', year: '1994' },
  { name: 'Delta Sigma Honorary Scholastic Society of the Healing Arts', year: '1994' },
  { name: 'Sigma Chi Psi National Professional Honorary Society', year: '1991' },
  { name: 'National Dean’s List', year: '1990–91' },
  { name: 'Co-President, Applied Kinesiology Club', org: 'Los Angeles College of Chiropractic', year: '1991–92' },
  { name: 'Marquis Who’s Who in Medicine and Healthcare', year: '1997–99' },
];

export const memberships: Credential[] = [
  { name: 'California Chiropractic Association' },
  { name: 'International College of Applied Kinesiology', year: '2017–2020' },
  { name: 'Optimal Health Systems Optimal Health Providers', year: 'appointed 2020' },
  { name: 'International Foundation for Nutrition and Health, associate member', year: '2004' },
];

export const highlights = credentialGroups.flatMap((g) => g.items).filter((c) => c.highlight);

/** Certifications for the Person structured data. */
export const credentialSchema = credentialGroups
  .flatMap((g) => g.items)
  .filter((c) => c.cert)
  .map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    name: c.name,
    credentialCategory: 'certification',
    ...(c.org ? { recognizedBy: { '@type': 'Organization', name: c.org } } : {}),
  }));
