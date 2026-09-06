import { site } from '../content/site'
import SocialLinks from './SocialLinks'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-kicker">Get in touch</p>
        <a className="footer-giant" href={`mailto:${site.email}`}>
          {site.email}
        </a>

        <div className="footer-top">
          <div>
            <p className="footer-name">{site.name}</p>
            <p className="footer-title-line">
              {site.title} · {site.location}
            </p>
            <p className="footer-bn" lang="bn">
              {site.nameBengali}
            </p>
          </div>
          <SocialLinks />
        </div>

        <div className="footer-base">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="footer-note">
            Prototype build — portfolio entries marked “pending” await upload and rights
            confirmation (see MISSING-ASSETS.md).
          </p>
        </div>
      </div>
    </footer>
  )
}
