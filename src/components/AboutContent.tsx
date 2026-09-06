import { site } from '../content/site'

// About content shared by the home section (05 / ABOUT) and the About page:
// large statement, concise biography, minimal timeline, quiet credibility.
export default function AboutContent() {
  return (
    <div className="about-content">
      <p className="about-statement">{site.aboutStatement}</p>
      <p className="about-bio">{site.aboutIntro}</p>

      <div className="about-columns">
        <div>
          <h3 className="about-label">Experience</h3>
          <ol className="timeline">
            {site.timeline.map((entry) => (
              <li key={entry.period}>
                <span className="timeline-period">{entry.period}</span>
                <span className="timeline-place">{entry.place}</span>
                <span className="timeline-note">{entry.note}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="about-label">Education</h3>
          <p className="education">
            {site.education.degree}
            <br />
            {site.education.institution}
          </p>
          <h3 className="about-label" style={{ marginTop: '2.5rem' }}>
            Selected organizations
          </h3>
          <ul className="org-list">
            {site.credibility.organizations.map((org) => (
              <li key={org}>{org}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="about-credibility">
        <span className="credibility-figure">{site.credibility.headline}</span>
        <span className="credibility-subline">{site.credibility.subline}</span>
        <span className="credibility-disciplines">{site.credibility.disciplines.join(' · ')}</span>
      </p>

      <p className="about-personal">{site.personalInterest.text}</p>
    </div>
  )
}
