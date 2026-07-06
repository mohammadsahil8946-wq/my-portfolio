import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiArrowDown, HiOutlineMail } from 'react-icons/hi'
import { FiArrowDownRight } from 'react-icons/fi'

const Hero = () => {
  const roles = ['Web Developer', 'WordPress Expert', 'AI Site Builder', 'API Integrator']
  const [roleIdx, setRoleIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  // Typewriter effect for the role
  useEffect(() => {
    const current = roles[roleIdx]
    const speed = deleting ? 50 : 100

    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1500)
      } else if (deleting && text === '') {
        setDeleting(false)
        setRoleIdx((roleIdx + 1) % roles.length)
      } else {
        setText(deleting
          ? current.slice(0, text.length - 1)
          : current.slice(0, text.length + 1))
      }
    }, speed)

    return () => clearTimeout(t)
  }, [text, deleting, roleIdx])

  // Generate floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
  }))

  return (
    <section id="home" className="hero">
      <div className="hero-grid" />
      <div className="hero-particles">
        {particles.map(p => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-greet"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hello, World — I am
        </motion.div>

        <h1 className="hero-name">
          <motion.span className="glitch-line"
            initial={{ y: 100 }} animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}>
            <span className="glitch-text">MO</span>
          </motion.span>
          <motion.span className="glitch-line"
            initial={{ y: 100 }} animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}>
            <span className="accent">SAHIL</span>
          </motion.span>
        </h1>

        <motion.div
          className="hero-role"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          &gt; {text}<span className="blink">_</span>
        </motion.div>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          A dedicated Web Developer from Jabalpur with hands-on experience in WordPress,
          SEO, AI Website Generation, and WhatsApp API integration. Building impactful
          digital solutions, one line of code at a time.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <a href="#contact" className="btn btn-primary">
            Hire Me <FiArrowDownRight />
          </a>
          <a href="#projects" className="btn btn-ghost">
            View Projects
          </a>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <span className="line" />
      </div>
    </section>
  )
}

export default Hero
