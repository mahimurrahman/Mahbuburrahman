import ServiceGroups from '../components/ServiceGroups'
import ContactCTA from '../components/ContactCTA'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ServicesPage() {
  usePageTitle('Services — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <h1>Services</h1>
        <p className="page-lede">
          Three areas of practice, built on nine years of corporate design work for a national
          bank.
        </p>
      </div>

      <section className="section container" style={{ paddingTop: 0 }} aria-label="Service groups">
        <ServiceGroups />
      </section>

      <ContactCTA />
    </>
  )
}
