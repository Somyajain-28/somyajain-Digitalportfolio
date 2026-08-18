import { useEffect, useState } from 'react'
import './Header.css'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#workshop', label: 'Workshop' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner container">
        <a href="#top" className="brand">
          <span className="brand__first">Somya</span> <span className="brand__last">Jain</span>
        </a>
        <nav className="site-nav" aria-label="Section navigation">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="site-nav__link">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
