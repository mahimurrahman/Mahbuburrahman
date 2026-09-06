import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../content/site'

const navItems = [
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// Floating frosted-glass pill navigation. Hides when scrolling down, returns
// when scrolling up; never hides while the mobile menu is open.
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [pillHidden, setPillHidden] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (!menuOpen) {
        if (y > lastY + 6 && y > 140) setPillHidden(true)
        else if (y < lastY - 6) setPillHidden(false)
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className={`nav-pill${pillHidden ? ' pill-hidden' : ''}`}>
        <Link to="/" className="wordmark">
          {site.name}
        </Link>

        <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                  <span className="nav-text">{item.label}</span>
                  <span className="nav-indicator" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <a href={`mailto:${site.email}`} className="cta-pill">
          Email <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav-panel"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="site-nav-panel" className={`nav-panel${menuOpen ? ' open' : ''}`}>
        <ul>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a href={`mailto:${site.email}`} className="cta-pill">
          Email <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
