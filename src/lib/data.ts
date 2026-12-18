export interface ProjectCaseSection {
  heading: string;
  techStack?: string;
  paragraphs: string[];
  images?: {
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
    layout?: "full" | "two-up";
  }[];
  hasSketchCompare?: boolean;
  compareOriginal?: string;
  compareFinal?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  dateLabel: string;
  summary: string;
  liveUrl: string;
  liveLabel: string;
  poster: string;
  featured: boolean;
  nextSlug: string;
  nextTitle: string;
  sections: ProjectCaseSection[];
}

export interface LinkedInPostItem {
  id: string;
  type: string;
  date: string;
  title: string;
  excerpt: string;
  banglaQuote?: string;
  likes?: string;
  href: string;
}

export interface DesignItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  poster: string;
  behanceUrl: string;
  caseSlug?: string;
  row?: 1 | 2;
}

export interface FoldItem {
  id: string;
  title: string;
  prompt: string;
  warmRoom?: boolean;
  featured?: boolean;
}

export interface DrawboardSketch {
  id: string;
  author: string;
  paper: "paper" | "white" | "cream";
  createdAt: string;
  dataUrl?: string;
  seedKind?:
    | "hello"
    | "hi"
    | "keep-going-1"
    | "keep-going-2"
    | "aman"
    | "unique"
    | "gr8"
    | "studio-hello";
}

export const SITE_PROFILE = {
  brandName: "mahbub",
  fullName: "Mahbubur Rahman",
  headlineTag: "Brand Identity • Creative Concept • Illustration",
  role: "Visual Designer & Artist",
  location: "Dhaka, Bangladesh",
  availability: "Available for projects",
  email: "art.mahbub@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=art.mahbub@gmail.com",
  phoneDisplay: "+880 1722-011440",
  phoneRaw: "+8801722011440",
  whatsappUrl: "https://wa.me/8801722011440",
  avatar: "/images/mahbub/profile-photo.jpg",
  linkedinActivityUrl:
    "https://www.linkedin.com/in/mahbuburrahmanart/recent-activity/all/",
  about: [
    "Hey, I’m Mahbubur.",
    "I’m a visual designer and artist based in Dhaka, crafting brand identities, editorial publications, and visual storytelling.",
    "I believe creativity arises from the synergy of logic and emotion—combining corporate precision with expressive artistic craft.",
    "Currently shaping visual communications at Bank Asia PLC., with work spanning brand systems, Bangla typography, calligraphy, and digital art.",
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mahbuburrahmanart/",
      kind: "linkedin" as const,
    },
    {
      label: "Behance",
      href: "https://www.behance.net/mahbub_rahman",
      kind: "behance" as const,
    },
    {
      label: "Pinterest",
      href: "https://www.pinterest.com/artmahbub/",
      kind: "pinterest" as const,
    },
    {
      label: "Facebook",
      href: "http://facebook.com/mahbub.rahman111",
      kind: "facebook" as const,
    },
  ],
  experience: [
    {
      id: "bank-asia",
      company: "Bank Asia Limited",
      period: "Sep 2017 – Present · 9 yrs 4 mos",
      employmentType: "Full-time",
      logo: "/images/mahbub/logos/bank-asia.svg",
      monogram: "BA",
      accent: "#0054A6",
      roles: [
        {
          title: "Brand communication Designer",
          period: "Sep 2017 – Present · 9 yrs 4 mos",
          location: "Bangladesh",
        },
        {
          title: "Graphic Designer",
          period: "Sep 2017 – Present · 9 yrs 4 mos",
          location: "Bank Asia Tower, Dhaka 1215, Bangladesh",
        },
      ],
    },
    {
      id: "graphicpeople",
      company: "GraphicPeople",
      period: "Sep 2013 – Aug 2017 · 4 yrs",
      employmentType: "Full-time",
      logo: "/images/mahbub/logos/graphicpeople.svg",
      monogram: "gp",
      accent: "#1e1e1c",
      roles: [
        {
          title: "Project Coordinator (Design)",
          period: "Sep 2013 – Aug 2017 · 4 yrs",
          location: "Banani, Dhaka 1213, Bangladesh",
        },
      ],
    },
    {
      id: "freelance-2013",
      company: "Freelance",
      period: "Apr 2013 – Aug 2013 · 5 mos",
      employmentType: "Freelance",
      logo: undefined,
      monogram: "FL",
      accent: "#5b6472",
      roles: [
        {
          title: "Freelance Graphic Designer",
          period: "Apr 2013 – Aug 2013 · 5 mos",
          location: "Dhaka, Bangladesh",
        },
      ],
    },
    {
      id: "freelance-2010",
      company: "Freelance",
      period: "Jan 2010 – Jun 2012 · 2 yrs 6 mos",
      employmentType: "Freelance",
      logo: undefined,
      monogram: "FL",
      accent: "#5b6472",
      roles: [
        {
          title: "Freelance Graphic Designer",
          period: "Jan 2010 – Jun 2012 · 2 yrs 6 mos",
          location: "Dhaka, Bangladesh",
        },
      ],
    },
    {
      id: "veritas",
      company: "Veritas Pharmaceuticals Ltd",
      period: "Jul 2010 – Mar 2011 · 9 mos",
      employmentType: "Full-time",
      logo: "/images/mahbub/logos/veritas.svg",
      monogram: "V",
      accent: "#3d3d38",
      roles: [
        {
          title: "Graphic Designer",
          period: "Jul 2010 – Mar 2011 · 9 mos",
          location: "Banani, Dhaka 1213, Bangladesh",
        },
      ],
    },
  ],
  education: [
    {
      school: "University of Dhaka",
      degree: "Bachelor of Fine Arts (BFA), Oriental Art · Grade: Second class",
      period: "2005 – 2013",
      logo: "/images/mahbub/logos/university-of-dhaka.svg",
      monogram: "DU",
    },
  ],
  services: [
    "Brand Design",
    "Visual Design",
    "Logo Design",
    "Illustration",
    "Print Design",
    "Animation",
  ],
  tools: [
    "Adobe InDesign",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe Firefly",
    "PaperPencil",
    "Traditional Pencil Drawing",
  ],
  ctaHeading: "Let’s collaborate on brand identity, editorial print, or illustration.",
  copyright: "© 2026 Mahbubur Rahman",
};

export const LINKEDIN_POSTS: LinkedInPostItem[] = [
  {
    id: "pohela-boishakh-1433",
    type: "Original Post",
    date: "April 14, 2026",
    likes: "17 likes",
    title: "Pohela Boishakh 1433 Greeting",
    banglaQuote: "নব আনন্দে বর্ণিল হোক জীবন -শুভ নববর্ষ ১৪৩৩",
    excerpt:
      "Bengali New Year creative celebration reflecting cultural Bangla typography, festive palette warmth, and expressive visual craft.",
    href: "https://www.linkedin.com/in/mahbuburrahmanart/recent-activity/all/",
  },
  {
    id: "independence-day-2026",
    type: "Original Post",
    date: "March 26, 2026",
    likes: "14 likes",
    title: "Bangladesh Independence Day Commemoration",
    excerpt:
      "Commemorative visual tribute marking March 26 Independence Day with disciplined heritage motifs and editorial contrast.",
    href: "https://www.linkedin.com/in/mahbuburrahmanart/recent-activity/all/",
  },
  {
    id: "bank-asia-27th-anniversary",
    type: "Corporate Storytelling",
    date: "Bank Asia PLC.",
    title: "Bank Asia 27th Anniversary & Heritage Milestones",
    excerpt:
      "Visual brand storytelling for institutional milestones at Bank Asia PLC., including the 27th anniversary celebration and Founder Chairman A. Rouf Chowdhury’s birth anniversary tribute.",
    href: "https://www.linkedin.com/in/mahbuburrahmanart/recent-activity/all/",
  },
  {
    id: "bank-asia-digital-payments",
    type: "Corporate Activity",
    date: "Bank Asia PLC.",
    title: "Digital Payments & Leadership Communications",
    excerpt:
      "Visual communications highlighting Bank Asia PLC.’s digital payments innovation, leadership announcements (DMD & CCO Md. Ariful Bari), and International Mother Language Day (21 February).",
    href: "https://www.linkedin.com/in/mahbuburrahmanart/recent-activity/all/",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "islamic-calendar-2024",
    title: "Islamic Calendar Design 2024",
    category: "Editorial & Calligraphy · Bank Asia",
    dateLabel: "Nov 2023",
    summary:
      "Wall calendar featuring 6 original calligraphy artworks under the theme “Illuminating Life.”",
    liveUrl:
      "https://www.behance.net/gallery/185609193/Islamic-Calendar-Design-2024",
    liveLabel: "View on Behance",
    poster: "/images/mahbub/islamic-calendar.webp",
    featured: true,
    nextSlug: "swift-code-identity",
    nextTitle: "Swift Code Brand Identity",
    sections: [
      {
        heading: "Concept & Direction",
        paragraphs: [
          "Commissioned for Bank Asia Islamic Banking’s 2024 wall calendar under the theme “Illuminating Life: Significant Human Life in the Light of Al Quran.”",
          "Each spread pairs expressive circular Arabic calligraphy medallions with deep teal, cobalt, and warm gold textures, balancing devotional warmth with crisp Bengali/English calendar legibility.",
        ],
      },
      {
        heading: "Craft & Production",
        techStack: "Adobe InDesign · Adobe Photoshop · Adobe Illustrator",
        paragraphs: [
          "Six bespoke calligraphic compositions were hand-balanced in Illustrator, layered over atmospheric painterly textures in Photoshop, and typeset across full-bleed wall spreads in InDesign.",
        ],
        images: [
          {
            src: "/images/mahbub/islamic-calendar.webp",
            alt: "Bank Asia Islamic Calendar 2024 spread collage featuring circular calligraphy",
            caption:
              "Bespoke calligraphy medallions paired with deep teal and sapphire print spreads.",
            width: 1400,
            height: 1094,
            layout: "full",
          },
        ],
      },
      {
        heading: "Inspect the Treatment",
        paragraphs: [
          "Drag the divider to compare the monochrome calligraphic ink study against the full-color print spread.",
        ],
        hasSketchCompare: true,
        compareFinal: "/images/mahbub/islamic-calendar.webp",
      },
    ],
  },
  {
    slug: "swift-code-identity",
    title: "Swift Code Brand Identity",
    category: "Brand Identity & System",
    dateLabel: "Sep 2023",
    summary:
      "Hexagonal ‘S’+‘C’ IT emblem, 3-shade brand palette, and two complete stationery packs.",
    liveUrl:
      "https://www.behance.net/gallery/180788517/Swift-Code-Logo-Brand-Identity-Design",
    liveLabel: "View on Behance",
    poster: "/images/mahbub/swift-code-identity.webp",
    featured: true,
    nextSlug: "annual-integrated-report-2022",
    nextTitle: "Annual Integrated Report 2022",
    sections: [
      {
        heading: "The Geometric Idea",
        paragraphs: [
          "Swift Code IT Solution needed a sharp, technical emblem that reads clearly from an app favicon to corporate stationery.",
          "I constructed a hexagonal monogram fusing the letters ‘S’ and ‘C’ around a central circuit node, locking every terminal onto an isometric construction grid.",
        ],
      },
      {
        heading: "Grid, Palette & Stationery",
        techStack: "Adobe Illustrator · Adobe Photoshop",
        paragraphs: [
          "Paired the geometric emblem with a high-contrast 3-shade palette—Signal Orange (#F26522), Charcoal Slate (#2B2B2B), and Crisp White (#FFFFFF)—across two complete print stationery packs.",
        ],
        images: [
          {
            src: "/images/mahbub/swift-code-identity.webp",
            alt: "Swift Code hexagonal S+C construction grid and orange wordmark lockup",
            caption:
              "Isometric S+C construction grid, monochrome states, and final Signal Orange lockup.",
            width: 1400,
            height: 1400,
            layout: "full",
          },
        ],
      },
      {
        heading: "Grid vs. Final Mark",
        paragraphs: [
          "Drag the divider to compare the monochrome wireframe study against the finished brand sheet.",
        ],
        hasSketchCompare: true,
        compareFinal: "/images/mahbub/swift-code-identity.webp",
      },
    ],
  },
  {
    slug: "annual-integrated-report-2022",
    title: "Annual Integrated Report 2022",
    category: "Flagship Editorial Publication",
    dateLabel: "Sep 2023",
    summary:
      "400-page Bank Asia flagship publication covering art direction, data viz, and print production.",
    liveUrl:
      "https://www.behance.net/gallery/180416521/Annual-Integrated-Report",
    liveLabel: "View on Behance",
    poster: "/images/mahbub/annual-integrated-report.webp",
    featured: true,
    nextSlug: "calendar-design-2024",
    nextTitle: "CALENDAR design 2024",
    sections: [
      {
        heading: "Scope & Architecture",
        paragraphs: [
          "Themed “Secure your financial future with your reliable bank,” Bank Asia PLC.’s 2022 Annual Integrated Report spans 400 pages of corporate strategy, governance, and financial statements.",
          "The cover centers on a hexagonal cluster representing five institutional pillars—Recognised, Sustainable, Credible, Reliable, Good Governance, and Diversified—anchored around the Bank Asia emblem.",
        ],
      },
      {
        heading: "Editorial Systems & Print",
        techStack: "Adobe InDesign · Adobe Photoshop · Adobe Illustrator",
        paragraphs: [
          "Built modular section dividers, custom financial infographics, typographic tables, and pre-press color separations to maintain clarity across 400 printed pages.",
        ],
        images: [
          {
            src: "/images/mahbub/annual-integrated-report.webp",
            alt: "Bank Asia Annual Integrated Report 2022 hardcover mockup",
            caption:
              "Annual Integrated Report 2022 hardcover with hexagonal pillar cluster.",
            width: 1400,
            height: 980,
            layout: "full",
          },
          {
            src: "/images/mahbub/corporate-outlook-booklet.webp",
            alt: "Corporate Outlook Booklet 2022 open spread",
            caption: "Companion Corporate Outlook Booklet 2022 (26-page highlights edition).",
            width: 1400,
            height: 1120,
            layout: "full",
          },
        ],
      },
    ],
  },
  {
    slug: "calendar-design-2024",
    title: "CALENDAR design 2024",
    category: "Print & Art Direction · Bank Asia",
    dateLabel: "Nov 2023",
    summary:
      "Bank Asia 2024 desk (5×8 in) and wall (13×21 in) calendar: “Cheerful Childhood.”",
    liveUrl: "https://www.behance.net/gallery/185429601/CALENDAR-design-2024",
    liveLabel: "View on Behance",
    poster: "/images/mahbub/calendar-design.webp",
    featured: true,
    nextSlug: "bangla-typography-patakopi",
    nextTitle: "Bangla Typography “পাতাকপি”",
    sections: [
      {
        heading: "Theme & Storytelling",
        paragraphs: [
          "Designed for Bank Asia PLC. around the theme “Cheerful Childhood, for a Better Tomorrow,” celebrating joyful scenes of childhood across rural and riverine Bangladesh.",
        ],
      },
      {
        heading: "Dual Format Production",
        techStack: "Adobe InDesign · Adobe Photoshop",
        paragraphs: [
          "Engineered for both 5×8 inch desk calendars and 13×21 inch wall calendars, pairing vivid seasonal photography with clean typographic holiday grids and dual-script display title lettering.",
        ],
        images: [
          {
            src: "/images/mahbub/calendar-design.webp",
            alt: "Bank Asia 2024 wall and desk calendar spreads",
            caption: "12 monthly spreads unified across 5×8 in desk and 13×21 in wall formats.",
            width: 1400,
            height: 1094,
            layout: "full",
          },
        ],
      },
    ],
  },
  {
    slug: "bangla-typography-patakopi",
    title: "Bangla Typography “পাতাকপি”",
    category: "Experimental Typography · Nov 2024",
    dateLabel: "Nov 2024",
    summary:
      "Organic Bangla lettering combining pencil drawing, Photoshop, and Adobe Firefly.",
    liveUrl: "https://www.behance.net/gallery/213699387/Bangla-Typography",
    liveLabel: "View on Behance",
    poster: "/images/mahbub/bangla-typography.webp",
    featured: false,
    nextSlug: "mts-apparel-identity",
    nextTitle: "MTS Apparel Identity",
    sections: [
      {
        heading: "Logic Meets Organic Form",
        techStack: "Traditional Pencil · Adobe Photoshop · Adobe Firefly",
        paragraphs: [
          "“পাতাকপি” (Patakopi / Cabbage) explores literal organic materiality in Bengali letterforms—starting with traditional pencil structural curves before sculpting crisp layered cabbage-leaf textures in Photoshop and Adobe Firefly.",
        ],
        images: [
          {
            src: "/images/mahbub/bangla-typography.webp",
            alt: "Bangla typography artwork spelling Patakopi in sculpted green cabbage leaves",
            caption: "Sculpted Bangla letterforms on deep botanical green.",
            width: 1400,
            height: 1400,
            layout: "full",
          },
        ],
      },
      {
        heading: "Pencil Study to Final Render",
        paragraphs: [
          "Drag the slider to compare the structural ink/pencil line study against the finished botanical render.",
        ],
        hasSketchCompare: true,
        compareFinal: "/images/mahbub/bangla-typography.webp",
      },
    ],
  },
  {
    slug: "mts-apparel-identity",
    title: "MTS Apparel Identity",
    category: "Brand Identity · Nov 2024",
    dateLabel: "Nov 2024",
    summary:
      "Modern brand mark and export-import identity for global fashion brand MTS Apparel.",
    liveUrl:
      "https://www.behance.net/gallery/194822451/MTS-Logo-Brand-Identity-Design",
    liveLabel: "View on Behance",
    poster: "/images/mahbub/mts-identity.webp",
    featured: false,
    nextSlug: "islamic-calendar-2024",
    nextTitle: "Islamic Calendar Design 2024",
    sections: [
      {
        heading: "Garment Craft & Global Trade",
        techStack: "Adobe Illustrator",
        paragraphs: [
          "Designed for MTS Apparels (“100% Export Oriented & Import Garments Industry”), integrating a stitched T-shirt silhouette as the ‘T’ and opposing import/export directional arrows carved into the ‘S’.",
        ],
        images: [
          {
            src: "/images/mahbub/mts-identity.webp",
            alt: "MTS Apparels grid construction and positive/negative stitched logo mark",
            caption: "Construction grid, stitch detailing, and positive/reversed lockups.",
            width: 1400,
            height: 2200,
            layout: "full",
          },
        ],
      },
    ],
  },
];

export const DESIGNS: DesignItem[] = [
  {
    id: "bangla-typography",
    title: "Bangla Typography · “পাতাকপি”",
    subtitle: "Pencil, Photoshop & Firefly",
    year: "Nov 2024",
    poster: "/images/mahbub/bangla-typography.webp",
    behanceUrl: "https://www.behance.net/gallery/213699387/Bangla-Typography",
    caseSlug: "bangla-typography-patakopi",
    row: 1,
  },
  {
    id: "mts-identity",
    title: "MTS Apparel · Brand Identity",
    subtitle: "Export-Import Garment Mark",
    year: "Nov 2024",
    poster: "/images/mahbub/mts-identity.webp",
    behanceUrl:
      "https://www.behance.net/gallery/194822451/MTS-Logo-Brand-Identity-Design",
    caseSlug: "mts-apparel-identity",
    row: 1,
  },
  {
    id: "corporate-outlook-booklet",
    title: "Corporate Outlook Booklet 2022",
    subtitle: "26-page Financial Highlights",
    year: "Dec 2023",
    poster: "/images/mahbub/corporate-outlook-booklet.webp",
    behanceUrl:
      "https://www.behance.net/gallery/185903135/Corporate-Outlook-Booklet-2022",
    caseSlug: "annual-integrated-report-2022",
    row: 1,
  },
  {
    id: "sadik-counsel-identity",
    title: "Sadik & Counsel · Law Identity",
    subtitle: "Justice Scale & Dialogue Mark",
    year: "Oct 2023",
    poster: "/images/mahbub/sadik-counsel-identity.webp",
    behanceUrl:
      "https://www.behance.net/gallery/181697797/Sadik-Counsel-Logo-and-Brand-Identity-Design",
    row: 1,
  },
  {
    id: "sustainability-report",
    title: "Sustainability Report · Print Cover",
    subtitle: "Bank Asia Environmental Storytelling",
    year: "Editorial",
    poster: "/images/mahbub/sustainability-report.webp",
    behanceUrl: "https://www.behance.net/mahbub_rahman",
    row: 1,
  },
  {
    id: "digital-art",
    title: "Digital Art · “Work from Wood”",
    subtitle: "Original Digital Painting",
    year: "2023",
    poster: "/images/mahbub/digital-art.webp",
    behanceUrl: "https://www.behance.net/gallery/180434085/Digital-Art",
    row: 2,
  },
  {
    id: "portrait-art",
    title: "Portrait ART · Traditional Pencil",
    subtitle: "Framed Graphite Portraiture",
    year: "2024",
    poster: "/images/mahbub/portrait-art.webp",
    behanceUrl: "https://www.behance.net/gallery/213692719/Portrait-ART",
    row: 2,
  },
  {
    id: "islamic-calendar",
    title: "Islamic Calendar 2024 · Calligraphy",
    subtitle: "6 Original Calligraphy Works",
    year: "Nov 2023",
    poster: "/images/mahbub/islamic-calendar.webp",
    behanceUrl:
      "https://www.behance.net/gallery/185609193/Islamic-Calendar-Design-2024",
    caseSlug: "islamic-calendar-2024",
    row: 2,
  },
  {
    id: "swift-code",
    title: "Swift Code · Isometric Grid Mark",
    subtitle: "S+C Hexagonal Emblem",
    year: "Sep 2023",
    poster: "/images/mahbub/swift-code-identity.webp",
    behanceUrl:
      "https://www.behance.net/gallery/180788517/Swift-Code-Logo-Brand-Identity-Design",
    caseSlug: "swift-code-identity",
    row: 2,
  },
  {
    id: "calendar-2024",
    title: "CALENDAR 2024 · Cheerful Childhood",
    subtitle: "Desk 5×8 in & Wall 13×21 in",
    year: "Nov 2023",
    poster: "/images/mahbub/calendar-design.webp",
    behanceUrl: "https://www.behance.net/gallery/185429601/CALENDAR-design-2024",
    caseSlug: "calendar-design-2024",
    row: 2,
  },
];

export const FOLD_ITEMS: FoldItem[] = [
  {
    id: "sketch-to-final",
    title: "Sketch to Final",
    featured: true,
    prompt:
      "Interactive Before/After studio divider comparing a graphite/charcoal sketch treatment against Mahbubur Rahman's finished artwork.",
  },
  {
    id: "brand-swatches",
    title: "Brand Swatches",
    featured: true,
    prompt:
      "Interactive brand palette switcher for Swift Code (#F26522, #2B2B2B, #FFFFFF) and Bank Asia PLC. (#0054A6, #008B8B, #D93829) with 1-click Hex copy.",
  },
  {
    id: "bangla-specimen",
    title: "Bangla Type Specimen",
    featured: true,
    warmRoom: true,
    prompt:
      "Interactive Bangla typography specimen featuring “পাতাকপি” and “নব আনন্দে বর্ণিল হোক জীবন” with weight and optical size controls.",
  },
  {
    id: "print-spread-zoom",
    title: "Print Spread Zoom",
    featured: true,
    prompt:
      "Interactive print-production inspection frame switching between Desk (5×8 in), Wall (13×21 in), and 400-page Report spreads with loupe zoom.",
  },
  {
    id: "mr-monogram",
    title: "MR Nib Monogram",
    prompt:
      "Architectural 48×48 grid monogram uniting M, R, and a calligraphic nib crown with adaptive light/dark theme contrast.",
  },
  {
    id: "islamic-calligraphy-grid",
    title: "Calligraphy Medallion",
    prompt:
      "Circular Arabic calligraphy composition preview balanced on a dual-axis editorial grid.",
  },
  {
    id: "swift-grid-lockup",
    title: "Hexagonal S+C Grid",
    prompt:
      "Isometric hexagonal S+C brand construction overlay with circuit node alignment guides.",
  },
  {
    id: "report-pillars",
    title: "Six Institutional Pillars",
    prompt:
      "Hexagonal pillar badge cluster for Bank Asia PLC. Annual Integrated Report 2022.",
  },
];

export const SEED_DRAWINGS: DrawboardSketch[] = [
  {
    id: "seed-1",
    author: "Mahbubur",
    paper: "cream",
    createdAt: "2026-12-01",
    seedKind: "hello",
  },
  {
    id: "seed-2",
    author: "Studio Guest",
    paper: "cream",
    createdAt: "2026-12-02",
    seedKind: "hi",
  },
  {
    id: "seed-3",
    author: "Anonymous",
    paper: "cream",
    createdAt: "2026-12-03",
    seedKind: "keep-going-1",
  },
  {
    id: "seed-4",
    author: "Anonymous",
    paper: "cream",
    createdAt: "2026-12-04",
    seedKind: "keep-going-2",
  },
  {
    id: "seed-5",
    author: "Dhaka Sketch",
    paper: "paper",
    createdAt: "2026-12-05",
    seedKind: "gr8",
  },
  {
    id: "seed-6",
    author: "Anonymous",
    paper: "cream",
    createdAt: "2026-12-06",
    seedKind: "unique",
  },
];
