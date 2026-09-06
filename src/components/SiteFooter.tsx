import { site } from '../content/site'
import SocialLinks from './SocialLinks'

// Extremely minimal footer.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-name">{site.name}</p>
        <p className="footer-line">
          {site.title}
          <br />
          {site.location}
        </p>
        <SocialLinks />
        <p className="footer-copy">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}
