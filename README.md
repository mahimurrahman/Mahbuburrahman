# Mahbubur Rahman — Personal Portfolio Website

Portfolio and professional services website for **Mahbubur Rahman**,
Brand & Communications Designer (9+ years, Bank Asia Limited, Dhaka).

Static-first React 19 + TypeScript (Vite). Design direction: Awwwards-grade
editorial restraint — type-led neutral monochrome with a single terracotta
accent, asymmetric work grids, floating frosted-glass pill navigation,
interactive discipline keywords with preview cards, a full-bleed inverted
philosophy band, film-grain atmosphere, and tactile micro-interactions
(animated underlines, magnetic CTA, pulsing status dot). Layout logic modeled
on the Landon reference; Bengali serif annotations (Noto Serif Bengali) as the
personal editorial mark.

## Source rules (non-negotiable)

- **Sourced content only.** Every fact traces to the client brief, the
  client-supplied documents, or his live Behance/Pinterest profiles
  (fetched 2026-09-06 — see `MISSING-ASSETS.md` §1). LinkedIn blocks
  scrapers; nothing on the site comes from anywhere else.
- No fabricated testimonials, metrics, or client names.
- Real portfolio entries = projects publicly posted on his own Behance;
  cards link out to them.
- Bank Asia corporate deliverables (Annual Report, Sustainability Report,
  Corporate Outlook, event X-stands) are flagged **"Pending rights
  confirmation"** until Mahbubur approves public display.
- Unpublished work is visibly flagged and deliberately **not linked**.
- No stock or third-party imagery anywhere; work cards use typographic
  covers until approved assets arrive.

## Structure

```
src/
  content/
    site.ts       Identity, positioning, career, education, 3 service groups, links
    projects.ts   Work inventory: 3 buckets, Behance sources + rights flags
  components/     SiteHeader, HeroStatement, ServiceGroups, WorkGrid, WorkCard,
                  ExperienceTable, AboutSummary, ContactCTA, SocialLinks, footer
  pages/          Home, Work, Services, About, Contact, NotFound
  styles/
    global.css    Design tokens + all styling
```

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
```

## Adding a real portfolio piece

1. Confirm publication rights (see `MISSING-ASSETS.md`).
2. In `src/content/projects.ts` add/replace an item:
   - Real + already on Behance → `source: 'behance'`, set `externalUrl`,
     `rightsStatus: 'on-behance'` (or keep `'pending-confirmation'` if it is
     a Bank Asia deliverable awaiting approval).
   - Not yet public → `source: 'pending'` (card shows the pending flag and
     does not link).
3. When approved imagery exists, swap the typographic cover in
   `WorkCard.tsx` for an optimized `<img>` with descriptive alt text.

## Deployment

- `npm run build` produces a static `dist/`.
- Host on any HTTPS static host; `public/_redirects` covers Netlify-style
  SPA fallback (configure the equivalent rewrite elsewhere).
- Before launch: connect the domain, verify HTTPS, test `mailto:` links,
  and work through `MISSING-ASSETS.md` §6.

## Fonts

- Inter (body) — SIL OFL, self-hosted via Fontsource
- Fraunces (editorial accents) — SIL OFL
- Noto Serif Bengali (Bengali annotations) — SIL OFL
