import { site } from '../content/site'

export default function SocialLinks() {
  const links = [site.links.linkedinProfile, site.links.behance, site.links.pinterest]
  return (
    <ul className="social-links">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noreferrer noopener">
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
