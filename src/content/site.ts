// SOURCE LEDGER — every fact below is traceable to one of:
//   1. Client redesign brief (hero copy, statement, timeline years, structure).
//   2. Behance profile mahbub_rahman (fetched live 2026-09-06; project titles,
//      covers, and artwork-visible years are real).
//   3. Earlier client-supplied documents (LinkedIn facts, contact email, links).
// LinkedIn itself blocks scraping — its facts come from client documents only.
// Do not add anything not covered by these sources.

export const site = {
  name: 'Mahbubur Rahman',
  nameBengali: 'মাহবুবুর রহমান',
  title: 'Brand & Communications Designer',
  location: 'Dhaka, Bangladesh',
  email: 'art.mahbub@gmail.com',

  hero: {
    support: 'Visual communication, brand identity and editorial design.',
    meta: ['Dhaka, Bangladesh', '9+ years of experience', 'Brand & Communications Designer'],
  },

  // Quiet editorial statement after the hero (client brief §8).
  statementLead: 'I design visual systems that turn information, ideas and identity into meaningful communication.',
  statementSupport:
    'Nine of those years sit inside Bank Asia — annual reports, sustainability reports, campaigns, and the brand collateral a national bank runs on.',

  // About (client brief §21).
  aboutStatement: 'A designer shaped by information, culture and visual communication.',
  aboutIntro:
    'I am a brand and communications designer in Dhaka. For more than nine years I have worked inside Bank Asia Limited, producing the bank’s annual and sustainability reports, corporate outlooks, campaign visuals, and brand-event materials — corporate communication that has to be accurate, consistent, and credible.',

  // Experience timeline (years supplied in the client redesign brief).
  timeline: [
    { period: '2010', place: 'Freelance', note: 'Independent practice' },
    { period: '2010–2011', place: 'Veritas Pharmaceuticals', note: 'Graphic Designer' },
    { period: '2013–2017', place: 'GraphicPeople', note: 'Project Coordinator (Design)' },
    { period: '2017–Present', place: 'Bank Asia Limited', note: 'Brand & Communications Designer' },
  ],

  education: {
    degree: 'BFA, Oriental Art',
    institution: 'University of Dhaka',
  },

  credibility: {
    headline: '9+ years',
    subline: 'professional experience',
    disciplines: ['Corporate communication', 'Brand identity', 'Editorial design', 'Campaign design'],
    organizations: ['Bank Asia', 'GraphicPeople', 'Veritas Pharmaceuticals'],
  },

  serviceGroups: [
    {
      number: '01',
      name: 'Corporate Reports & Publications',
      items: ['Annual reports', 'Sustainability reports', 'Corporate outlooks', 'Editorial publications'],
    },
    {
      number: '02',
      name: 'Campaign & Event Design',
      items: ['Campaign visuals', 'Event communication', 'Print materials', 'Environmental graphics'],
    },
    {
      number: '03',
      name: 'Brand Identity',
      items: ['Logo systems', 'Brand collateral', 'Visual identity'],
    },
    {
      number: '04',
      name: 'Illustration',
      items: ['Custom illustration', 'Visual storytelling'],
    },
    {
      number: '05',
      name: 'Presentation & Information Design',
      items: ['Corporate presentations', 'Information graphics', 'Visual communication'],
    },
  ],

  marquee: [
    'Corporate Reports & Publications',
    'Campaign & Event Design',
    'Brand Identity',
    'Editorial Design',
    'Illustration',
    'Visual Communication',
  ],

  personalInterest: {
    text: 'Outside corporate work, a continuing personal practice in Bangla typography, character design, and illustration.',
    behanceProject: 'https://www.behance.net/gallery/213699387/Bangla-Typography',
  },

  links: {
    linkedinProfile: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mahbuburrahmanart/' },
    linkedinServices: { label: 'LinkedIn Services', href: 'https://www.linkedin.com/services/page/00031432063a621569/' },
    behance: { label: 'Behance', href: 'https://www.behance.net/mahbub_rahman' },
    pinterest: { label: 'Pinterest', href: 'https://www.pinterest.com/artmahbub/' },
  },
} as const
