import type { WorkItem } from '../content/projects'
import { Link } from 'react-router-dom'

// Complete work index — an editorial list, not cards. Rows reveal a floating
// preview image on hover (pointer devices); each row opens the case study.
export default function WorkIndex({ items }: { items: WorkItem[] }) {
  return (
    <ol className="work-index">
      {items.map((item, i) => (
        <li key={item.slug} className="index-row">
          <Link to={`/work/${item.slug}`} className="index-link">
            <span className="index-number">{String(i + 1).padStart(2, '0')}</span>
            <span className="index-title">
              {item.bangla ? <span lang="bn">{item.title}</span> : item.title}
            </span>
            <span className="index-category">{item.category}</span>
            <span className="index-year">{item.year ?? '—'}</span>
            <span className="index-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <div className="index-preview" aria-hidden="true">
            <img src={item.image} alt="" loading="lazy" />
          </div>
        </li>
      ))}
    </ol>
  )
}
