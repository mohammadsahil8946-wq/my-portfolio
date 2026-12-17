import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero3D from './Hero3D'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'

const Hero = () => {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          setIsDark(document.documentElement.classList.contains('dark'))
        }
      })
    })
    observer.observe(document.documentElement, { attributes: true })
    setIsDark(document.documentElement.classList.contains('dark'))
    return () => observer.disconnect()
  }, [])

  // Text container to animate from Left
  const textContainerVariants = {
    hidden: { opacity: 0, x: -150 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  }

  // Screenshot wale colors (light theme ke liye readable version)
  const colors = isDark
    ? { '--hero-bg': '#0a0a0a', '--hero-text': '#ededea', '--hero-sec': '#8f8f8b', '--hero-line': '#2a2a28', '--hero-accent': '#ffd60a', '--hero-on-accent': '#0a0a0a' }
    : { '--hero-bg': '#fafaff', '--hero-text': '#17162b', '--hero-sec': '#5d5c70', '--hero-line': '#dcdbea', '--hero-accent': '#4f46e5', '--hero-on-accent': '#ffffff' }

  const buttonBase = 'flex items-center justify-center gap-3 h-12 px-6 text-[13px] font-normal tracking-[0.02em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hero-accent)]'

  return (
    <section
      id="home"
      style={{ ...colors, fontFamily: "'Manrope', system-ui, sans-serif" }}
      className="relative min-h-screen min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[var(--hero-bg)] pt-20"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&family=Sora:wght@300&display=swap');`}</style>

      <Hero3D isDark={isDark} />

      <motion.div
        variants={textContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-[1500px] mx-auto px-6 lg:px-10 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
      >
        {/* Left: heading + description */}
        <div className="text-left">
          <h1
            style={{ fontFamily: "'Sora', system-ui, sans-serif" }}
            className="text-[27px] sm:text-[34px] xl:text-[42px] leading-[1.25] font-light tracking-[-0.025em] text-[var(--hero-text)] mb-4"
          >
            <motion.div variants={itemVariants}>Building Digital Experiences</motion.div>
            <motion.div variants={itemVariants}>That Feel Different.</motion.div>
          </h1>

          <motion.div variants={itemVariants} className="max-w-md text-[13px] md:text-[15px] font-light leading-[1.8] text-[var(--hero-sec)]">
            <p>Frontend Developer specializing in React, modern UI engineering and interactive web experiences.</p>
            <p className="hidden md:block mt-2 text-[14px]">
              I turn complex ideas into clean, responsive and engaging digital experiences using modern frontend technologies.
            </p>
          </motion.div>
        </div>

        {/* Right: intro + buttons */}
        <motion.div variants={itemVariants} className="flex flex-col lg:items-end gap-5">
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: 'easeInOut' }}
              className="w-10 h-[2px] bg-[var(--hero-accent)] origin-left"
            />
            <span className="text-[13px] font-light text-[var(--hero-sec)]">Hello, I'm a developer</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
            <a href="#contact" className={`${buttonBase} border border-[var(--hero-line)] text-[var(--hero-text)] hover:border-[var(--hero-accent)]`}>
              Let's Connect
            </a>
            <a href="#projects" className={`${buttonBase} group bg-[var(--hero-accent)] text-[var(--hero-on-accent)] hover:brightness-110`}>
              Explore My Work
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={16} />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <a href="#projects" className="relative z-10 self-center flex flex-col items-center gap-1 pb-5 text-[12px] font-light tracking-[0.04em] text-[var(--hero-sec)]">
        Learn more
        <FiChevronDown size={16} />
      </a>
    </section>
  )
}

export default Hero
