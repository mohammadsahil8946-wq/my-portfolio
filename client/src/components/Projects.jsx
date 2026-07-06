import React from 'react'
import { motion } from 'framer-motion'
import WebCard from './WebCard'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const projects = [
  {
    num: '01',
    title: 'IT Department Website',
    desc: 'A full-stack website for the IT department featuring a feedback collection form, an admin panel for review and management, and a relational database backend. Built and tested locally on XAMPP, then deployed live.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP'],
    live: 'https://www.it2025.itbotzjbp.in/',
    github: 'https://github.com/mohammadsahil8946-wq/IT-Department-Website-',
  },
]

const Projects = () => {
  return (
    <section id="projects" style={{ background: 'var(--bg-2)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">04 / Selected Work</span>
        <h2 className="section-title">
          Featured <span className="accent">Projects</span>
        </h2>
      </motion.div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <WebCard className="project-card">
              <div className="project-num">{p.num}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-stack">
                {p.stack.map(t => <span key={t} className="tech-tag">{t}</span>)}
              </div>
              <div className="project-links">
                <a href={p.live} target="_blank" rel="noreferrer">
                  <FiExternalLink /> Live Site
                </a>
                <a href={p.github} target="_blank" rel="noreferrer">
                  <FiGithub /> Source
                </a>
              </div>
            </WebCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects
