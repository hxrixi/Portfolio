import { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'About',      href: '#about'      },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact'    },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        {/* Logo */}
        <button className="nav-logo" onClick={() => scrollTo('hero')}>
          Harini M
        </button>

        {/* Desktop links */}
        <nav className="nav-links">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1)
            return (
              <button
                key={id}
                className={`nav-link ${activeSection === id ? 'active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            )
          })}
        </nav>

        {/* CTA */}
        <button
          className="btn btn-primary nav-cta"
          onClick={() => scrollTo('contact')}
        >
          Hire Me
        </button>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(({ label, href }) => {
          const id = href.slice(1)
          return (
            <button
              key={id}
              className={`mobile-link ${activeSection === id ? 'active' : ''}`}
              onClick={() => { scrollTo(id); setMenuOpen(false) }}
            >
              {label}
            </button>
          )
        })}
        <button
          className="btn btn-primary"
          onClick={() => { scrollTo('contact'); setMenuOpen(false) }}
        >
          Hire Me
        </button>
      </div>
    </header>
  )
}
