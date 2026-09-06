import SectionIndex from '../components/SectionIndex'
import AboutContent from '../components/AboutContent'
import ContactBlock from '../components/ContactBlock'
import { usePageTitle } from '../hooks/usePageTitle'

export default function AboutPage() {
  usePageTitle('About — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <p className="page-eyebrow" lang="bn">
          মাহবুবুর রহমান
        </p>
        <h1 className="page-title">About</h1>
      </div>

      <section className="section container" style={{ paddingTop: 0 }} aria-label="Biography">
        <SectionIndex number="05" label="About" />
        <AboutContent />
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
