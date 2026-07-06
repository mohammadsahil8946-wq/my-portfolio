import React, { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#home', label: '01 // Home' },
    { href: '#about', label: '02 // About' },
    { href: '#skills', label: '03 // Skills' },
    { href: '#experience', label: '04 // Work' },
    { href: '#projects', label: '05 // Projects' },
    { href: '#contact', label: '06 // Contact' },
  ]

  return (
    <nav className="navbar" style={scrolled ? { boxShadow: '0 4px 20px rgba(0,0,0,0.5)' } : {}}>
      <a href="#home" className="logo">
        MO <span>SAHIL</span>
      </a>
      <ul className={open ? 'open' : ''}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          </li>
        ))}
      </ul>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <HiX /> : <HiMenu />}
      </button>
    </nav>
  )
}

export default Navbar
