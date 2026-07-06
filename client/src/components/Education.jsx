import React from 'react'
import { motion } from 'framer-motion'
import WebCard from './WebCard'
import { HiAcademicCap } from 'react-icons/hi'
import { FaUniversity, FaSchool } from 'react-icons/fa'

const edu = [
  {
    icon: <HiAcademicCap />,
    degree: 'B.Tech — Computer Science',
    school: 'Currently Pursuing · 4th Semester',
    year: 'Ongoing',
    score: 'In Progress',
  },
  {
    icon: <FaUniversity />,
    degree: 'Diploma in Information Technology',
    school: 'Kala Niketan Polytechnic, Jabalpur',
    year: '2022 – 2025',
    score: 'CGPA 7.25',
  },
  {
    icon: <FaSchool />,
    degree: '12th — M.P. Board',
    school: 'Higher Secondary',
    year: '2022',
    score: '77.40 %',
  },
  {
    icon: <FaSchool />,
    degree: '10th — M.P. Board',
    school: 'Secondary',
    year: '2020',
    score: '66.80 %',
  },
]

const Education = () => {
  return (
    <section id="education">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">05 / Education</span>
        <h2 className="section-title">
          Academic <span className="accent">Path</span>
        </h2>
      </motion.div>

      <div className="edu-grid">
        {edu.map((e, i) => (
          <motion.div
            key={e.degree}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <WebCard className="edu-card">
              <div className="edu-icon">{e.icon}</div>
              <h3 className="edu-degree">{e.degree}</h3>
              <p className="edu-school">{e.school}</p>
              <div className="edu-meta">
                <span className="year">{e.year}</span>
                <span className="score">{e.score}</span>
              </div>
            </WebCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Education
