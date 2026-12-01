import { useEffect, useState } from 'react'
import { BookOpen, Menu, Search, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    ['Home', 'home'],
    ['Question Papers', 'library'],
    ['Subjects', 'subjects'],
    ['About', 'about'],
  ]

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="brand" href="#home" aria-label="RGPV PYQ Portal home">
          <span className="brand-mark"><BookOpen size={21} /></span>
          <span><strong>RGPV</strong> PYQ</span>
        </a>
        <nav className={`nav-links ${open ? 'nav-links-open' : ''}`} aria-label="Main navigation">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-search" href="#library" onClick={() => setOpen(false)}>
            <Search size={17} /> Search papers
          </a>
        </nav>
        <a className="nav-search" href="#library" aria-label="Search question papers">
          <Search size={18} />
        </a>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
