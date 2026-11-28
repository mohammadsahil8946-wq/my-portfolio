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

  return (
    <>
      {/* 
        Floating Pill Navbar 
        Top Spacing: top-6 (24px) -> prompt asked 20-28px
        Max Width: 1180px
      */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-6 inset-x-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none"
      >
        <div
          className={`flex items-center justify-between w-full max-w-[1180px] rounded-full pointer-events-auto transition-all duration-300
            /* Height & Padding */
            ${isScrolled ? 'h-[64px] px-5 md:px-7' : 'h-[72px] px-5 md:px-7'}
            
            /* Colors & Border & Blur */
            bg-[var(--nav-surface)] backdrop-blur-xl border border-[var(--border-color)]
            
            /* Shadow */
            ${isScrolled ? 'shadow-[0_8px_30px_rgb(0,0,0,0.08)]' : 'shadow-none'}
          `}
        >
          {/* Left: Logo & Name */}
          <a href="#home" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--bg-main)] flex items-center justify-center font-bold text-lg transition-transform duration-300 group-hover:scale-105">
              S
            </div>
            <span className="font-semibold text-[var(--text-main)] tracking-tight text-[16px] md:text-[18px]">
              Mo Sahil
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 font-sans">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1)
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative text-[14px] md:text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 px-1 py-1.5 ${
                    isActive ? 'text-[var(--text-main)]' : 'text-[var(--text-sec)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-[var(--text-main)]/5 rounded-md -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              )
            })}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 md:gap-4 shrink-0">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full hover:bg-[var(--border-color)] transition-colors text-[var(--text-sec)] hover:text-[var(--text-main)] outline-none"
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDark ? 180 : 0, scale: isDark ? 1 : 0.9 }}
                transition={{ duration: 0.3 }}
              >
                {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
              </motion.div>
            </button>

            {/* Let's Talk CTA */}
            <a
              href="#contact"
              className="hidden md:flex items-center gap-1.5 bg-[var(--accent)] text-[var(--bg-main)] px-4 py-2 rounded-full text-[13px] font-semibold transition-transform duration-300 hover:scale-105 group"
            >
              Let's Talk
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={14} />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-1.5 text-[var(--text-main)] outline-none"
            >
              {isMobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[var(--bg-main)]/95 backdrop-blur-xl pt-28 px-6 md:hidden flex flex-col overflow-y-auto"
          >
            <div className="flex flex-col gap-2 font-sans">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  className="text-xl font-medium text-[var(--text-main)] py-4 border-b border-[var(--border-color)] flex justify-between items-center"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 pb-8"
            >
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex justify-center items-center gap-2 bg-[var(--accent)] text-[var(--bg-main)] px-6 py-4 rounded-full text-base font-semibold w-full"
              >
                Let's Talk
                <FiArrowRight size={18} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar