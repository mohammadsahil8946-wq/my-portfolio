import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero3D from './Hero3D'
import { FiArrowRight } from 'react-icons/fi'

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
    hidden: { opacity: 0, x: -150 }, // Left side se start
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

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--bg-main)] pt-20">
      
      {/* 3D Object (Right side se aayega) */}
      <Hero3D isDark={isDark} />

      {/* Text Content (Left side se aayega) */}
      <motion.div 
        variants={textContainerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1180px] w-full mx-auto px-6 relative z-10 flex flex-col items-center text-center"
      >
        
        <div className="flex flex-col items-center">
          
          {/* Intro Label with Line Animation */}
          <div className="mb-8 flex items-center gap-4">
            {/* Expanding Line - Clearly visible */}
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
              className="w-12 h-[2px] bg-[var(--accent)] origin-left"
            />
            <span className="text-[12px] md:text-[14px] font-mono tracking-[0.1em] uppercase text-[var(--text-sec)] font-semibold">
              HELLO, I'M A DEVELOPER
            </span>
          </div>

          {/* Main Heading - Font Weight is now Light (Thin) */}
          <h1 className="text-[50px] leading-[1.1] md:text-[80px] lg:text-[100px] font-light tracking-[-0.03em] text-[var(--text-main)] mb-8 flex flex-col items-center">
            <div className="overflow-hidden">
              <motion.div variants={itemVariants}>Building Digital</motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div variants={itemVariants}>Experiences That</motion.div>
            </div>
            <div className="overflow-hidden pb-2">
              <motion.div variants={itemVariants}>
                Feel <span className="text-[var(--accent)] font-medium">Different.</span>
              </motion.div>
            </div>
          </h1>

          {/* Description */}
          <motion.div variants={itemVariants} className="max-w-xl text-center mb-12">
            <p className="text-[16px] md:text-[20px] font-normal text-[var(--text-main)] leading-[1.8] mb-4">
              Frontend Developer specializing in React, modern UI engineering and interactive web experiences.
            </p>
            <p className="text-[14px] md:text-[16px] text-[var(--text-sec)] leading-[1.8] font-light">
              I turn complex ideas into clean, responsive and engaging digital experiences using modern frontend technologies.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#projects" 
              className="group flex items-center justify-center gap-2 bg-[var(--accent)] text-[var(--bg-main)] px-8 py-4 rounded-full font-semibold text-sm md:text-base transition-transform duration-300 hover:scale-105"
            >
              Explore My Work
              <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </a>
            <a 
              href="#contact" 
              className="flex items-center justify-center gap-2 bg-transparent border border-[var(--border-color)] text-[var(--text-main)] px-8 py-4 rounded-full font-medium text-sm md:text-base hover:bg-[var(--text-main)]/5 transition-colors duration-300"
            >
              Let's Connect
            </a>
          </motion.div>
        </div>

      </motion.div>
    </section>
  )
}

export default Hero