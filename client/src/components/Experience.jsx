import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {
  return (
    <section id="experience">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">03 / Experience</span>
        <h2 className="section-title">
          Work <span className="accent">Journey</span>
        </h2>
      </motion.div>

      <motion.div
        className="timeline"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="timeline-item">
          <div className="timeline-date">6 Months · Recent</div>
          <h3 className="timeline-title">Web Developer</h3>
          <p className="timeline-company">MBG Card Company</p>
          <ul className="timeline-list">
            <li>Developed and customized WordPress websites — both e-Commerce and informational — for multiple clients.</li>
            <li>Implemented on-page and technical SEO strategies to improve rankings and drive organic traffic.</li>
            <li>Integrated AI Website Generation tools to accelerate the development workflow and reduce build time.</li>
            <li>Built WhatsApp Automation flows for client engagement and support.</li>
            <li>Managed CRM onboarding processes and maintained regular communication with clients.</li>
            <li>Handled social media automation to amplify clients' online presence.</li>
          </ul>
        </div>

        <div className="timeline-item">
          <div className="timeline-date">01 August 2024 · Certified</div>
          <h3 className="timeline-title">Web Development Training</h3>
          <p className="timeline-company">Aegis I Net — Certified Training Center</p>
          <ul className="timeline-list">
            <li>Completed structured training in core web development fundamentals.</li>
            <li>Hands-on projects covering front-end stack and deployment.</li>
          </ul>
        </div>
      </motion.div>
    </section>
  )
}

export default Experience
