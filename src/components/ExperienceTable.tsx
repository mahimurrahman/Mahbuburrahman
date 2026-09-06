import { site } from '../content/site'

export default function ExperienceTable() {
  return (
    <div className="experience-table">
      {site.career.map((entry) => (
        <div className="experience-row" key={`${entry.role}-${entry.organization}`}>
          <span className="experience-role">{entry.role}</span>
          <span className="experience-org">{entry.organization}</span>
          <span className="experience-note">{entry.note}</span>
        </div>
      ))}
      <div className="experience-row">
        <span className="experience-role">{site.education.degree}</span>
        <span className="experience-org">{site.education.institution}</span>
        <span className="experience-note">Education</span>
      </div>
    </div>
  )
}
