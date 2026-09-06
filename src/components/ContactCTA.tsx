import { site } from '../content/site'

// Single CTA: direct email first, LinkedIn Services as the one secondary route
// (client brief §Sitemap 5).
export default function ContactCTA() {
  return (
    <section className="contact-cta" aria-labelledby="contact-cta-heading">
      <div className="container contact-cta-inner">
        <h2 id="contact-cta-heading">Have a report, campaign, or brand brief in mind?</h2>
        <a className="contact-cta-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <p className="contact-cta-alt">
          Service details and enquiries:{' '}
          <a href={site.links.linkedinServices.href} target="_blank" rel="noreferrer noopener">
            LinkedIn Services <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
    </section>
  )
}
