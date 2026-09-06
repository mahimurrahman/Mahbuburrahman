import { itemsByBucket } from '../content/projects'
import type { WorkItem } from '../content/projects'
import WorkCard from './WorkCard'
import Reveal from './Reveal'

// Selected Work is grouped by the three service buckets, not chronological
// (client brief §Sitemap 3). Cards reveal with a light stagger on scroll.
export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const groups = itemsByBucket(items)
  return (
    <div className="work-groups">
      {groups.map(({ bucket, items: bucketItems }) => (
        <section className="work-group" key={bucket} aria-labelledby={`wg-${slugify(bucket)}`}>
          <div className="work-group-head">
            <h3 id={`wg-${slugify(bucket)}`}>{bucket}</h3>
            <span className="work-group-count">
              {bucketItems.length} {bucketItems.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
          <div className="work-grid">
            {bucketItems.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 2) * 90}>
                <WorkCard item={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '')
}
