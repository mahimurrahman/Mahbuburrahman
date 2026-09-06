import SectionIndex from '../components/SectionIndex'
import ContactBlock from '../components/ContactBlock'
import SocialLinks from '../components/SocialLinks'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ContactPage() {
  usePageTitle('Contact — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <h1 className="page-title">Contact</h1>
        <p className="page-lede">
          Email is the fastest way to reach Mahbubur — a short note about the deliverable,
          timeline, and audience is enough to start.
        </p>
      </div>

      <section className="contact-section" aria-label="Contact">
        <div className="container">
          <SectionIndex number="06" label="Contact" />
          <ContactBlock />
          <div className="contact-page-links">
            <p className="about-label">Elsewhere</p>
            <SocialLinks />
          </div>
        </div>
      </section>
    </>
  )
}
