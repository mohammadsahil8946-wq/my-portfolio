import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">01 / About Me</span>
        <h2 className="section-title">
          The <span className="accent">Developer</span><br />Behind The Code
        </h2>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p>
            I'm <strong>Mo Sahil</strong>, a Computer Science undergrad currently in my
            4th semester, also holding a <strong>Diploma in IT</strong> from Kala Niketan
            Polytechnic, Jabalpur.
          </p>
          <p>
            Over the last 6 months at <strong>MBG Card Company</strong>, I've shipped
            WordPress e-commerce and informational sites, executed SEO strategies that
            moved organic traffic, integrated <strong>WhatsApp APIs</strong> for client
            automation, and used AI tools to accelerate the build cycle.
          </p>
          <p>
            I love clean code, sharp interfaces, and shipping things that actually work
            in production. Outside of work — cricket, football, and exploring whatever
            new web tech just dropped.
          </p>
        </motion.div>

        <motion.div
          className="info-grid"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="info-item">
            <div className="label">Name</div>
            <div className="value">Mo Sahil</div>
          </div>
          <div className="info-item">
            <div className="label">DOB</div>
            <div className="value">05 Sep 2004</div>
          </div>
          <div className="info-item">
            <div className="label">Location</div>
            <div className="value">Jabalpur, M.P.</div>
          </div>
          <div className="info-item">
            <div className="label">Languages</div>
            <div className="value">Hindi, English</div>
          </div>
          <div className="info-item">
            <div className="label">Email</div>
            <div className="value" style={{ fontSize: '0.85rem' }}>mohammadsahil8946@gmail.com</div>
          </div>
          <div className="info-item">
            <div className="label">Phone</div>
            <div className="value">+91 9303936025</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
