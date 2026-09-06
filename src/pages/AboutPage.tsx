import ExperienceTable from '../components/ExperienceTable'
import ContactCTA from '../components/ContactCTA'
import { site } from '../content/site'
import { usePageTitle } from '../hooks/usePageTitle'

export default function AboutPage() {
  usePageTitle('About — Mahbubur Rahman')

  return (
    <>
      <div className="page-head container">
        <p className="page-eyebrow" lang="bn">
          {site.nameBengali}
        </p>
        <h1>About</h1>
      </div>

      <section className="section container" style={{ paddingTop: 0 }} aria-label="Background">
        <p className="about-intro">{site.aboutIntro}</p>

        <ExperienceTable />

        <div className="about-personal">
          <h2>Personal work</h2>
          <p>{site.personalInterest.text}</p>
          <p>
            <a
              href={site.personalInterest.behanceProject}
              target="_blank"
              rel="noreferrer noopener"
              className="text-link"
            >
              Bangla Typography on Behance <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>

        <p className="approval-note">
          Factual background as supplied by Mahbubur; wording is a working draft pending his final
          approval.
        </p>
      </section>

      <ContactCTA />
    </>
  )
}
