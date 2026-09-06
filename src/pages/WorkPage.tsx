import SectionIndex from '../components/SectionIndex'
import WorkIndex from '../components/WorkIndex'
import ContactBlock from '../components/ContactBlock'
import { workItems } from '../content/projects'
import { site } from '../content/site'
import { usePageTitle } from '../hooks/usePageTitle'

// The complete archive — every published project in one editorial index.
export default function WorkPage() {
  usePageTitle('Work Archive — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <h1 className="page-title">The archive</h1>
        <p className="page-lede">
          Every project published on Behance, in one index. Full documentation for each piece —
          spreads, systems, and applications — lives on{' '}
          <a href={site.links.behance.href} target="_blank" rel="noreferrer noopener" className="text-link">
            Behance ↗
          </a>
          .
        </p>
      </div>

      <section className="section container" style={{ paddingTop: 0 }} aria-label="Work archive">
        <SectionIndex number="01" label="All Work" />
        <WorkIndex items={workItems} />
      </section>

      <section className="contact-section" aria-label="Contact">
        <div className="container">
          <SectionIndex number="02" label="Contact" />
          <ContactBlock />
        </div>
      </section>
    </>
  )
}
