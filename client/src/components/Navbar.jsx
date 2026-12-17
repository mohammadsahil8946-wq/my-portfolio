import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX, FiArrowRight } from 'react-icons/fi'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isDark, setIsDark] = useState(false)

  // Theme Setup
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setIsDark(false)
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setIsDark(true)
    }
  }

  // Scroll Behavior
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll Spy (Active Section)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -60% 0px' }
    )
    navLinks.forEach((link) => {
      const element = document.querySelector(link.href)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  // Mobile Menu Lock
  useEffect(() => {
    if (isMobileMenuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isMobileMenuOpen])

  // Escape ya desktop size pe aate hi menu band
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setIsMobileMenuOpen(false)
    const onKey = (e) => { if (e.key === 'Escape') close() }
    const onResize = () => { if (desktop.matches) close() }
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [])

  const solid = isScrolled || isMobileMenuOpen

  const vars = 'nav-theme'
  const font = { fontFamily: "'Manrope', system-ui, sans-serif" }
  const iconButton = 'flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--text)] transition-colors hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]'

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap');
        .nav-theme { --bg: #fafaff; --text: #17162b; --sec: #5d5c70; --line: #dcdbea; --accent: #4f46e5; }
        .dark .nav-theme { --bg: #0a0a0a; --text: #ededea; --sec: #8f8f8b; --line: #242422; --accent: #ffd60a; }
      `}</style>

      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={font}
        className={`fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color] duration-300 ${vars} ${
          solid ? 'bg-[var(--bg)] border-[var(--line)]' : 'bg-transparent border-transparent'
        }`}
      >
        <div className={`mx-auto flex max-w-6xl items-center justify-between border-x px-4 md:px-8 transition-all duration-300 ${
          solid ? 'h-[60px] border-[var(--line)]' : 'h-[72px] border-transparent'
        }`}>
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-2.5 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--line)] text-[15px] font-semibold text-[var(--text)] transition-transform duration-300 group-hover:-rotate-6">
              S
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[var(--text)]">Mo Sahil</span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1)
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative isolate rounded-md px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive ? 'text-[var(--text)]' : 'text-[var(--sec)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-md border border-[var(--line)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button type="button" onClick={toggleTheme} aria-label="Toggle Theme" className={iconButton}>
              <motion.span key={String(isDark)} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
                {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
              </motion.span>
            </button>

            <a href="#contact" className="group hidden lg:flex h-9 items-center gap-1.5 rounded-md border border-[var(--line)] px-4 text-[13px] font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]">
              Let's Talk
              <FiArrowRight className="transition-transform group-hover:translate-x-1" size={14} />
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
              className={`${iconButton} lg:hidden`}
            >
              {isMobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={font}
            data-lenis-prevent
            className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[var(--bg)] px-4 pt-20 pb-8 lg:hidden ${vars}`}
          >
            <div className="rounded-lg border border-[var(--line)] divide-y divide-[var(--line)]">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.substring(1)
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    className={`flex items-center justify-between px-4 py-4 text-[16px] font-medium ${isActive ? 'text-[var(--accent)]' : 'text-[var(--text)]'}`}
                  >
                    {link.name}
                    <FiArrowRight size={16} className="opacity-50" />
                  </motion.a>
                )
              })}
            </div>

            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 flex w-full shrink-0 items-center justify-center gap-2 rounded-md border border-[var(--line)] py-3.5 text-[15px] font-semibold text-[var(--text)]"
            >
              Let's Talk
              <FiArrowRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
