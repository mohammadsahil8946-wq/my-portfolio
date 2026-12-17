import React from 'react'
import { motion, MotionConfig } from 'framer-motion'

const educationData = [
  { degree: 'Bachelor of Technology (B.Tech), CSE', institution: 'Hitkarini College Of Engineering, Jabalpur', date: 'Expected 2027', label: 'CGPA', score: '7.00', percent: 70, note: 'Currently in 5th Sem' },
  { degree: 'Diploma, Information Technology', institution: 'Kala Niketan Polytechnic, Jabalpur', date: '2022 - 2025', label: 'CGPA', score: '7.25', percent: 72.5 },
  { degree: 'Higher Secondary (12th), M.P. Board', institution: 'M.P. Board', date: '2022', label: 'Score', score: '77.40%', percent: 77.4 },
  { degree: 'Secondary (10th), M.P. Board', institution: 'M.P. Board', date: '2020', label: 'Score', score: '66.80%', percent: 66.8 },
]

const sora = { fontFamily: "'Sora', sans-serif" }

const Education = () => (
  <MotionConfig reducedMotion="user">
    <section
      id="education"
      className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
        [--bg:#fafaff] [--panel:#ffffff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea] [--accent:#4f46e5]
        dark:[--bg:#0a0a0a] dark:[--panel:#0f0f0f] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422] dark:[--accent:#ffd60a]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&family=Sora:wght@300&display=swap');`}</style>

      <div className="max-w-6xl mx-auto border-x border-[var(--line)]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="px-4 md:px-8 py-14 md:py-20 text-[28px] md:text-[38px] font-light tracking-[-0.025em] text-[var(--text)] border-b border-[var(--line)]"
          style={sora}
        >
          Education
        </motion.h2>

        <ol>
          {educationData.map((edu, index) => (
            <motion.li
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
              className="group grid md:grid-cols-[190px_1fr_200px] border-b border-[var(--line)] last:border-b-0 transition-colors hover:bg-[var(--panel)]"
            >
              <p className="px-5 pt-5 md:p-8 md:border-r border-[var(--line)] text-[13px] text-[var(--accent)]">{edu.date}</p>

              <div className="relative px-5 py-3 md:p-8">
                <span aria-hidden="true" className="hidden md:block absolute -left-[5px] top-10 h-[9px] w-[9px] rounded-full border border-[var(--accent)] bg-[var(--bg)] transition-colors group-hover:bg-[var(--accent)]" />
                <h3 className="text-[17px] md:text-[20px] font-light leading-snug text-[var(--text)]" style={sora}>{edu.degree}</h3>
                <p className="mt-2 text-[13px] font-light">{edu.institution}</p>
                {edu.note && (
                  <p className="mt-3 inline-block rounded border border-[var(--line)] px-2.5 py-1 text-[11px]">{edu.note}</p>
                )}
              </div>

              <div className="px-5 pb-5 md:p-8 md:border-l border-[var(--line)]">
                <p className="flex items-baseline gap-2">
                  <span className="text-[26px] font-light text-[var(--text)]" style={sora}>{edu.score}</span>
                  <span className="text-[11px]">{edu.label}</span>
                </p>
                <div className="mt-3 h-[3px] rounded-full bg-[var(--line)]">
                  <motion.div
                    initial={{ width: 0 }} whileInView={{ width: `${edu.percent}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}
                    className="h-full rounded-full bg-[var(--accent)]"
                  />
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  </MotionConfig>
)

export default Education
