// SOURCE LEDGER — every fact below is traceable to one of:
//   1. Client build brief (career history, positioning, education, structure).
//   2. Behance profile mahbub_rahman (fetched live 2026-09-06; project titles + URLs are real).
//   3. Pinterest profile artmahbub (fetched live 2026-09-06; board names confirm interests).
//   4. Earlier client-supplied plan (LinkedIn facts, contact email, supplied links).
// LinkedIn itself blocks scraping (HTTP 999) — its facts come from the client-supplied
// document only. Do not add anything not covered by these sources.

export const site = {
  name: 'Mahbubur Rahman',
  nameBengali: 'মাহবুবুর রহমান',
  title: 'Brand & Communications Designer',
  location: 'Dhaka, Bangladesh',
  email: 'art.mahbub@gmail.com',

  // Verbatim client positioning. The hero renders this as the primary statement.
  positioning:
    'Brand & Communications Designer specializing in corporate reporting, campaigns, and brand events — 9 years producing annual reports, sustainability reports, and brand collateral for a national bank.',
  positioningLead: 'Brand & Communications Designer specializing in corporate reporting, campaigns, and brand events.',
  positioningTail: '9 years producing annual reports, sustainability reports, and brand collateral for a national bank.',

  // Condensed, factual bio — no aspirational language.
  aboutIntro:
    'I am a brand and communications designer in Dhaka. For more than nine years I have worked inside Bank Asia Limited, producing the bank’s annual and sustainability reports, corporate outlooks, campaign visuals, and brand-event materials — corporate communication that has to be accurate, consistent, and credible.',

  career: [
    {
      role: 'Brand & Communications Designer',
      organization: 'Bank Asia Limited',
      note: '9+ years · corporate branding, annual / sustainability / corporate-outlook reports, campaign and brand-event production',
      current: true,
    },
    {
      role: 'Project Coordinator (Design)',
      organization: 'GraphicPeople',
      note: 'Prior role',
      current: false,
    },
    {
      role: 'Graphic Designer',
      organization: 'Veritas Pharmaceuticals',
      note: 'Prior role',
      current: false,
    },
    {
      role: 'Freelance graphic designer',
      organization: 'Independent practice',
      note: 'Prior work',
      current: false,
    },
  ],

  education: {
    degree: 'BFA, Oriental Art',
    institution: 'University of Dhaka',
  },

  // Grounded in his own Behance project ("Bangla Typography") and the
  // Pinterest boards ("Bangla Typography by Mahbub", "Character Design").
  personalInterest: {
    text: 'Outside corporate work, a continuing personal interest in Bangla and Islamic typography, character design, and illustration.',
    behanceProject: 'https://www.behance.net/gallery/213699387/Bangla-Typography',
  },

  serviceGroups: [
    {
      number: '01',
      name: 'Corporate Reports & Publications',
      description:
        'Annual reports, sustainability reports, corporate outlooks, and booklets — information-dense content structured into clear, readable publications.',
      items: [
        'Annual reports',
        'Sustainability reports',
        'Corporate outlooks',
        'Booklets & editorial layouts',
        'Information design',
      ],
    },
    {
      number: '02',
      name: 'Campaign & Event Design',
      description:
        'Campaign visuals and brand-event production for real venues and real deadlines — from concept through print-ready production.',
      items: [
        'Campaign visuals',
        'Signage & X-stands',
        'Backdrops & festoons',
        'Presentations',
        'Event collateral',
      ],
    },
    {
      number: '03',
      name: 'Brand Identity',
      description:
        'Corporate branding, logo and identity systems, and the printed collateral that carries a brand day to day.',
      items: [
        'Logo & identity systems',
        'Corporate branding',
        'Brand collateral',
        'Calendars & print',
        'Illustration',
      ],
    },
  ],

  links: {
    linkedinProfile: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mahbuburrahmanart/',
    },
    linkedinServices: {
      label: 'LinkedIn Services',
      href: 'https://www.linkedin.com/services/page/00031432063a621569/',
    },
    behance: {
      label: 'Behance',
      href: 'https://www.behance.net/mahbub_rahman',
    },
    pinterest: {
      label: 'Pinterest',
      // Profile handle per client brief, verified reachable 2026-09-06.
      href: 'https://www.pinterest.com/artmahbub/',
    },
  },
} as const
