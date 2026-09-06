import { site } from '../content/site'

// Editorial services list — thin dividers, no cards, no decoration.
export default function ServiceGroups() {
  return (
    <div className="service-groups">
      {site.serviceGroups.map((group) => (
        <section className="service-group" key={group.number} aria-labelledby={`sg-${group.number}`}>
          <div className="service-group-head">
            <span className="service-number" aria-hidden="true">
              {group.number}
            </span>
            <h3 id={`sg-${group.number}`}>{group.name}</h3>
          </div>
          <ul className="service-items">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
