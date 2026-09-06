import WorkGrid from '../components/WorkGrid'
import ContactCTA from '../components/ContactCTA'
import { workItems } from '../content/projects'
import { usePageTitle } from '../hooks/usePageTitle'

export default function WorkPage() {
  usePageTitle('Work — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <h1>Work</h1>
        <p className="page-lede">
          Grouped by the kind of communication it solves. Corporate deliverables produced for Bank
          Asia are shown with a pending-rights flag until their display is confirmed — real
          portfolio imagery is added only after approval.
        </p>
      </div>

      <section className="section container" style={{ paddingTop: 0 }} aria-label="All projects">
        <WorkGrid items={workItems} />
      </section>

      <ContactCTA />
    </>
  )
}
