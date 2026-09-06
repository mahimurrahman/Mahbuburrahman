import SectionIndex from '../components/SectionIndex'
import ServiceGroups from '../components/ServiceGroups'
import ContactBlock from '../components/ContactBlock'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ServicesPage() {
  usePageTitle('Services — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <h1 className="page-title">Services</h1>
        <p className="page-lede">
          Five areas of practice, built on nine years of corporate design inside a national bank.
        </p>
      </div>

      <section className="section container" style={{ paddingTop: 0 }} aria-label="Services">
        <SectionIndex number="03" label="Services" />
        <ServiceGroups />
      </section>

      <section className="contact-section" aria-label="Contact">
        <div className="container">
          <SectionIndex number="06" label="Contact" />
          <ContactBlock />
        </div>
      </section>
    </>
  )
}
