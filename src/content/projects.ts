// WORK INVENTORY — three buckets per the client brief, grouped (not chronological).
//
// source "behance"  = confirmed real project, publicly posted by Mahbubur on his own
//                     Behance profile (fetched live 2026-09-06). Cards link out.
// source "pending"  = real work stated by the client brief but not yet published
//                     anywhere; card is visibly flagged and deliberately NOT linked.
//
// Bank Asia corporate deliverables (Annual Report, Sustainability Report, Corporate
// Outlook, event X-stands) carry `rightsStatus: 'pending'` per the brief: they must
// not be presented as final until Mahbubur confirms public display. They already
// exist publicly on his Behance, so the card links there but keeps the flag.
//
// `role` and `deliverables` are conservative, grounded readings of each project —
// no invented job titles, team sizes, or outcomes.

export const serviceBuckets = [
  'Corporate Reports & Publications',
  'Campaign & Event Design',
  'Brand Identity',
] as const

export type ServiceBucket = (typeof serviceBuckets)[number]

export interface WorkItem {
  slug: string
  title: string
  bucket: ServiceBucket
  description: string
  /** Only when the year is stated in the project title itself. */
  year?: string
  role: string
  deliverables: string[]
  /** behance = real asset (links out) · pending = awaiting upload, not linked. */
  source: 'behance' | 'pending'
  externalUrl?: string
  /** Bank Asia deliverables stay flagged until Mahbubur approves public display. */
  rightsStatus: 'pending-confirmation' | 'on-behance'
}

const bankAsiaRole = 'Design — in-house, Bank Asia'

export const workItems: WorkItem[] = [
  // --- Corporate Reports & Publications ---------------------------------
  {
    slug: 'annual-integrated-report',
    title: 'Annual Integrated Report',
    bucket: 'Corporate Reports & Publications',
    description:
      'Annual report publication designed end to end — editorial structure, information design, and final layouts.',
    role: bankAsiaRole,
    deliverables: ['Editorial layout', 'Information design', 'Print production'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/180416521/Annual-Integrated-Report',
    rightsStatus: 'pending-confirmation',
  },
  {
    slug: 'sustainability-report',
    title: 'Sustainability Report',
    bucket: 'Corporate Reports & Publications',
    description:
      'Sustainability report publication — dense corporate and environmental content structured for readability.',
    role: bankAsiaRole,
    deliverables: ['Publication design', 'Charts & infographics', 'Print production'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/80137149/SUSTAINABILITY-report',
    rightsStatus: 'pending-confirmation',
  },
  {
    slug: 'corporate-outlook-booklet-2022',
    title: 'Corporate Outlook Booklet',
    bucket: 'Corporate Reports & Publications',
    description: 'Corporate outlook booklet, 2022 edition.',
    year: '2022',
    role: bankAsiaRole,
    deliverables: ['Booklet layout', 'Print production'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/185903135/Corporate-Outlook-Booklet-2022',
    rightsStatus: 'pending-confirmation',
  },
  {
    slug: 'corporate-outlook-2017',
    title: 'Corporate Outlook',
    bucket: 'Corporate Reports & Publications',
    description: 'Corporate outlook publication, 2017 edition.',
    year: '2017',
    role: bankAsiaRole,
    deliverables: ['Publication layout', 'Print production'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/79794289/Corporate-Outlook-2017',
    rightsStatus: 'pending-confirmation',
  },

  // --- Campaign & Event Design ------------------------------------------
  {
    slug: 'brand-event-production',
    title: 'Brand event production',
    bucket: 'Campaign & Event Design',
    description:
      'Signage, X-stands, backdrops, and event collateral produced for corporate brand events.',
    role: 'Design & production — in-house, Bank Asia',
    deliverables: ['Signage', 'X-stands', 'Backdrops', 'Event collateral'],
    source: 'pending',
    rightsStatus: 'pending-confirmation',
  },
  {
    slug: 'corporate-presentations',
    title: 'Corporate presentations',
    bucket: 'Campaign & Event Design',
    description:
      'Presentation systems for corporate reporting and internal communication — structured slides and data visualization.',
    role: 'Design & production — in-house, Bank Asia',
    deliverables: ['Slide systems', 'Data visualization'],
    source: 'pending',
    rightsStatus: 'pending-confirmation',
  },
  {
    slug: 'campaign-visuals',
    title: 'Campaign visuals',
    bucket: 'Campaign & Event Design',
    description:
      'Campaign and promotional assets produced across print and digital formats.',
    role: 'Design — in-house, Bank Asia',
    deliverables: ['Key visuals', 'Print & digital assets'],
    source: 'pending',
    rightsStatus: 'pending-confirmation',
  },

  // --- Brand Identity ------------------------------------------------------
  {
    slug: 'swift-code-identity',
    title: 'Swift Code',
    bucket: 'Brand Identity',
    description: 'Logo and brand identity design for Swift Code.',
    role: 'Identity designer',
    deliverables: ['Logo design', 'Brand identity'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/180788517/Swift-Code-Logo-Brand-Identity-Design',
    rightsStatus: 'on-behance',
  },
  {
    slug: 'sadik-counsel-identity',
    title: 'Sadik & Counsel',
    bucket: 'Brand Identity',
    description: 'Logo and brand identity design for Sadik & Counsel.',
    role: 'Identity designer',
    deliverables: ['Logo design', 'Brand identity'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/181697797/Sadik-Counsel-Logo-and-Brand-Identity-Design',
    rightsStatus: 'on-behance',
  },
  {
    slug: 'mts-identity',
    title: 'MTS',
    bucket: 'Brand Identity',
    description: 'Logo and brand identity design for MTS.',
    role: 'Identity designer',
    deliverables: ['Logo design', 'Brand identity'],
    source: 'behance',
    externalUrl: 'https://www.behance.net/gallery/194822451/MTS-Logo-Brand-Identity-Design',
    rightsStatus: 'on-behance',
  },
]

/** Homepage featured set: one large lead project + two staggered supports. */
export const featuredWork = workItems.filter((item) =>
  ['annual-integrated-report', 'sustainability-report', 'swift-code-identity'].includes(item.slug),
)

/** Pending items surfaced as an index strip on the homepage. */
export const pendingWork = workItems.filter((item) => item.source === 'pending')

export function itemsByBucket(items: WorkItem[]): Array<{ bucket: ServiceBucket; items: WorkItem[] }> {
  return serviceBuckets
    .map((bucket) => ({ bucket, items: items.filter((item) => item.bucket === bucket) }))
    .filter((group) => group.items.length > 0)
}
