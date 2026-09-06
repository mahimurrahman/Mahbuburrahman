import { Link, useParams } from 'react-router-dom'
import { getWorkBySlug, nextWorkItem } from '../content/projects'
import { usePageTitle } from '../hooks/usePageTitle'

// Case study — a digital exhibition room. Structure follows the brief:
// title block → hero image → the work → where the full documentation lives →
// next project. Only verified facts are filled in; richer documentation
// (spreads, systems, applications) links out to Behance.
export default function CaseStudyPage() {
  const { slug } = useParams()
  const item = getWorkBySlug(slug)

  usePageTitle(item ? `${item.title} — Mahbubur Rahman` : 'Not found — Mahbubur Rahman')

  if (!item) {
    return (
      <div className="not-found container">
        <p className="ex-number">404</p>
        <h1 className="page-title">Not found</h1>
        <p>
          <Link to="/work" className="text-link">
            Back to the archive →
          </Link>
        </p>
      </div>
    )
  }

  const next = nextWorkItem(item.slug)

  return (
    <article className="case-study container">
      <header className="case-head">
        <p className="ex-meta">
          <span className="ex-accent">{item.category}</span>
          {item.year ? <span> · {item.year}</span> : null}
        </p>
        <h1 className="case-title">
          {item.titleLines.map((line) =>
            item.bangla ? (
              <span key={line} lang="bn">
                {line}
              </span>
            ) : (
              <span key={line}>{line}</span>
            ),
          )}
        </h1>
      </header>

      <figure className="case-hero">
        <img src={item.image} alt={item.imageAlt} loading="eager" />
      </figure>

      <div className="case-body">
        <section aria-label="The work">
          <h2 className="about-label">The work</h2>
          <p className="case-desc">{item.description}</p>
          <a
            href={item.externalUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-link"
          >
            Full documentation on Behance <span aria-hidden="true">↗</span>
          </a>
        </section>
        <aside aria-label="Project details">
          <h2 className="about-label">Details</h2>
          <dl className="case-details">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            {item.year && (
              <div>
                <dt>Year</dt>
                <dd>{item.year}</dd>
              </div>
            )}
            {(item.slug === 'annual-integrated-report' || item.slug === 'sustainability-report') && (
              <div>
                <dt>Organization</dt>
                <dd>Bank Asia</dd>
              </div>
            )}
            <div>
              <dt>Published</dt>
              <dd>
                <a href={item.externalUrl} target="_blank" rel="noreferrer noopener" className="text-link">
                  Behance ↗
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <footer className="case-next">
        <Link to="/work" className="text-link">
          ← The archive
        </Link>
        <Link to={`/work/${next.slug}`} className="case-next-link">
          <span className="about-label">Next project</span>
          <span className="case-next-title">{next.title}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </article>
  )
}
