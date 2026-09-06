import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Page not found — Mahbubur Rahman')

  return (
    <div className="not-found container">
      <p className="meta">404</p>
      <h1>Page not found</h1>
      <p>
        The page you are looking for does not exist.{' '}
        <Link to="/" className="text-link">
          Back to home →
        </Link>
      </p>
    </div>
  )
}
