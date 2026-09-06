import type { WorkItem } from '../content/projects'
import WorkCard from './WorkCard'
import Reveal from './Reveal'
import { pendingWork } from '../content/projects'

// Asymmetric editorial stagger: lead project large (16:10) with narrative
// metadata aside, two supports in an unequal staggered split, then an index
// strip of pending items. Cards reveal with stagger on scroll.
export default function FeaturedWork({ items }: { items: WorkItem[] }) {
  const [lead, ...rest] = items
  if (!lead) return null

  return (
    <div className="featured">
      <Reveal>
        <WorkCard item={lead} variant="lead" />
      </Reveal>
      <div className="featured-stagger">
        {rest.map((item, i) => (
          <Reveal key={item.slug} delay={i * 120}>
            <WorkCard item={item} variant="stagger" />
          </Reveal>
        ))}
      </div>
      <Reveal delay={100}>
        <aside className="pending-index" aria-label="Work pending upload">
          <span className="pending-index-label">Also in production</span>
          <div className="pending-index-body">
            <ul>
              {pendingWork.map((item) => (
                <li key={item.slug}>
                  {item.title}
                  <span className="pending-tag">Pending rights confirmation</span>
                </li>
              ))}
            </ul>
            <a href="/work" className="text-link">
              Full work index <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </Reveal>
    </div>
  )
}
