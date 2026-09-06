import { site } from '../content/site'

export default function ServiceGroups({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`service-groups${compact ? ' compact' : ''}`}>
      {site.serviceGroups.map((group) => (
        <section className="service-group" key={group.number} aria-labelledby={`sg-${group.number}`}>
          <div className="service-group-head">
            <span className="service-number" aria-hidden="true">
              {group.number}
            </span>
            <h3 id={`sg-${group.number}`}>{group.name}</h3>
          </div>
          <div className="service-group-body">
            <p>{group.description}</p>
            <ul className="service-items">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  )
}
