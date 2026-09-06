import { Link } from 'react-router-dom'
import { site } from '../content/site'

// Contact — the conclusion of the film. Large whitespace, one primary CTA.
export default function ContactBlock() {
  return (
    <div className="contact-block">
      <h2 className="contact-headline">
        Have a report,
        <br />
        campaign,
        <br />
        or brand brief?
      </h2>
      <a className="contact-email" href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <div className="contact-actions">
        <a className="contact-primary" href={`mailto:${site.email}`}>
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
        <a
          href={site.links.linkedinServices.href}
          target="_blank"
          rel="noreferrer noopener"
          className="text-link"
        >
          LinkedIn Services <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="contact-elsewhere">
        <Link to="/contact" className="text-link">
          Contact page
        </Link>
      </p>
    </div>
  )
}
