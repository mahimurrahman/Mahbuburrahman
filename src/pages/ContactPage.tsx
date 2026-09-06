import ContactCTA from '../components/ContactCTA'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ContactPage() {
  usePageTitle('Contact — Mahbubur Rahman')

  return (
    <div className="container contact-page">
      <div className="page-head" style={{ paddingBottom: 0 }}>
        <h1>Contact</h1>
        <p className="page-lede">
          Email is the fastest way to reach Mahbubur — include a short note about the deliverable,
          timeline, and audience.
        </p>
      </div>
      <ContactCTA />
    </div>
  )
}
