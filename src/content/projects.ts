// WORK ARCHIVE — "a digital design archive", not a card grid.
//
// Every item below is a real, publicly posted project from Mahbubur's own
// Behance profile (fetched live 2026-09-06). Images are his own project
// covers, self-hosted in /public/images per the client redesign brief.
// Years marked "verified" are visible in the artwork itself; the timeline
// years on the About page come from the client brief.
//
// `composition` controls each project's exhibition layout on the home page —
// no two featured projects share the same composition.

export const categories = [
  'Corporate Reports & Publications',
  'Campaign & Event Design',
  'Brand Identity',
  'Typography & Lettering',
  'Illustration & Art',
] as const

export type Category = (typeof categories)[number]

export type Composition =
  | 'lead' // metadata aside, huge image below (Project 01)
  | 'spread' // image-first magazine spread (Project 02)
  | 'identity' // brand-system presentation (Project 03)
  | 'typography' // typography-dominant, cultural break (Project 04)
  | 'art' // dark, cinematic, image-dominant (Project 05)
  | 'gallery' // clean multi-image gallery feel (Project 06)

export interface WorkItem {
  slug: string
  title: string
  /** Display title broken into editorial lines. */
  titleLines: string[]
  category: Category
  description: string
  /** Only when the year is verified (visible in the artwork or its title). */
  year?: string
  image: string
  imageAlt: string
  externalUrl: string
  /** Featured compositions on the home page, in curated order. */
  composition?: Composition
  /** Bangla-titled works stay untranslated. */
  bangla?: boolean
}

export const workItems: WorkItem[] = [
  {
    slug: 'annual-integrated-report',
    title: 'Annual Integrated Report',
    titleLines: ['Annual', 'Integrated', 'Report'],
    category: 'Corporate Reports & Publications',
    description:
      'Annual report publication designed end to end — editorial structure, information design, and final print layouts for the bank’s flagship document.',
    year: '2022',
    image: '/images/annual-integrated-report.webp',
    imageAlt: 'Annual Integrated Report 2022 publication for Bank Asia — printed edition mockup',
    externalUrl: 'https://www.behance.net/gallery/180416521/Annual-Integrated-Report',
    composition: 'lead',
  },
  {
    slug: 'sustainability-report',
    title: 'Sustainability Report',
    titleLines: ['Sustainability', 'Report'],
    category: 'Corporate Reports & Publications',
    description:
      'Sustainability report cover and publication design — environmental storytelling for corporate reporting.',
    year: '2016',
    image: '/images/sustainability-report.webp',
    imageAlt: 'Sustainability Report 2016 cover — ocean plastic environmental imagery for Bank Asia',
    externalUrl: 'https://www.behance.net/gallery/80137149/SUSTAINABILITY-report',
    composition: 'spread',
  },
  {
    slug: 'swift-code-identity',
    title: 'Swift Code',
    titleLines: ['Swift Code', 'Brand Identity'],
    category: 'Brand Identity',
    description:
      'Logo and brand identity system — mark construction, typography, and application for an IT solution brand.',
    image: '/images/swift-code-identity.webp',
    imageAlt: 'Swift Code logo construction grid — hexagonal mark evolution and logotype',
    externalUrl: 'https://www.behance.net/gallery/180788517/Swift-Code-Logo-Brand-Identity-Design',
    composition: 'identity',
  },
  {
    slug: 'bangla-typography',
    title: 'Bangla Typography',
    titleLines: ['বাংলা টাইপোগ্রাফি'],
    category: 'Typography & Lettering',
    description:
      'Experimental Bangla letterforms — sculpted, photographed, and composed as typographic art.',
    image: '/images/bangla-typography.webp',
    imageAlt: 'Bangla letterforms sculpted from fresh vegetables on a deep green ground',
    externalUrl: 'https://www.behance.net/gallery/213699387/Bangla-Typography',
    composition: 'typography',
    bangla: true,
  },
  {
    slug: 'portrait-art',
    title: 'Portrait Art',
    titleLines: ['Portrait', 'Art'],
    category: 'Illustration & Art',
    description:
      'Graphite portrait study — commissioned drawing in the traditional medium.',
    image: '/images/portrait-art.webp',
    imageAlt: 'Framed graphite portrait drawing — traditional media portrait study',
    externalUrl: 'https://www.behance.net/gallery/213692719/Portrait-ART',
    composition: 'art',
  },
  {
    slug: 'islamic-calendar',
    title: 'Islamic Calendar Design',
    titleLines: ['Islamic', 'Calendar', 'Design'],
    category: 'Campaign & Event Design',
    description:
      'Islamic calendar design 2024 — calligraphic art direction across a full calendar system.',
    year: '2024',
    image: '/images/islamic-calendar.webp',
    imageAlt: 'Islamic Calendar Design 2024 — calligraphic spreads in blue and gold',
    externalUrl: 'https://www.behance.net/gallery/185609193/Islamic-Calendar-Design-2024',
    composition: 'gallery',
  },

  // ----- full archive (index only on the home page) -----
  {
    slug: 'corporate-outlook-booklet',
    title: 'Corporate Outlook Booklet',
    titleLines: ['Corporate', 'Outlook Booklet'],
    category: 'Corporate Reports & Publications',
    description: 'Corporate outlook booklet, 2022 edition.',
    year: '2022',
    image: '/images/corporate-outlook-booklet.webp',
    imageAlt: 'Corporate Outlook Booklet 2022 — printed booklet design',
    externalUrl: 'https://www.behance.net/gallery/185903135/Corporate-Outlook-Booklet-2022',
  },
  {
    slug: 'corporate-outlook-2017',
    title: 'Corporate Outlook',
    titleLines: ['Corporate', 'Outlook'],
    category: 'Corporate Reports & Publications',
    description: 'Corporate outlook publication, 2017 edition.',
    year: '2017',
    image: '/images/corporate-outlook-2017.webp',
    imageAlt: 'Corporate Outlook 2017 — corporate publication design',
    externalUrl: 'https://www.behance.net/gallery/79794289/Corporate-Outlook-2017',
  },
  {
    slug: 'mts-identity',
    title: 'MTS Brand Identity',
    titleLines: ['MTS', 'Brand Identity'],
    category: 'Brand Identity',
    description: 'Logo and brand identity design for MTS.',
    image: '/images/mts-identity.webp',
    imageAlt: 'MTS logo and brand identity design',
    externalUrl: 'https://www.behance.net/gallery/194822451/MTS-Logo-Brand-Identity-Design',
  },
  {
    slug: 'sadik-counsel-identity',
    title: 'Sadik & Counsel',
    titleLines: ['Sadik & Counsel'],
    category: 'Brand Identity',
    description: 'Logo and brand identity design for Sadik & Counsel.',
    image: '/images/sadik-counsel-identity.webp',
    imageAlt: 'Sadik & Counsel logo and brand identity design',
    externalUrl: 'https://www.behance.net/gallery/181697797/Sadik-Counsel-Logo-and-Brand-Identity-Design',
  },
  {
    slug: 'calendar-design',
    title: 'Calendar Design',
    titleLines: ['Calendar', 'Design'],
    category: 'Campaign & Event Design',
    description: 'Calendar design 2024 — visual system across twelve months.',
    year: '2024',
    image: '/images/calendar-design.webp',
    imageAlt: 'Calendar Design 2024 — monthly visual system',
    externalUrl: 'https://www.behance.net/gallery/185429601/CALENDAR-design-2024',
  },
  {
    slug: 'digital-art',
    title: 'Digital Art',
    titleLines: ['Digital', 'Art'],
    category: 'Illustration & Art',
    description: 'Digital painting — personal illustration work.',
    image: '/images/digital-art.webp',
    imageAlt: 'Digital painting — Work from Wood, forest scene illustration',
    externalUrl: 'https://www.behance.net/gallery/180434085/Digital-Art',
  },
]

/** The curated exhibition on the home page, in presentation order. */
export const exhibition: WorkItem[] = workItems.filter((item) => item.composition)

export function getWorkBySlug(slug: string | undefined): WorkItem | undefined {
  return workItems.find((w) => w.slug === slug)
}

export function nextWorkItem(slug: string): WorkItem {
  const pool = exhibition.length > 1 ? exhibition : workItems
  const idx = pool.findIndex((w) => w.slug === slug)
  return pool[(idx + 1) % pool.length]
}
