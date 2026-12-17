import React from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaWordpress, FaMeta, FaMagnifyingGlassChart, FaWandMagicSparkles } from 'react-icons/fa6'
import { SiJavascript, SiReact, SiNextdotjs, SiTailwindcss, SiExpress, SiMysql, SiPostgresql, SiGoogleanalytics } from 'react-icons/si'

// span = desktop pe card ki width (6 column grid), cols = andar ke logo columns
const skillGroups = [
  {
    title: 'Frontend', note: 'Responsive interfaces with React and Next.js.',
    span: 'lg:col-span-4', cols: 'grid-cols-2 sm:grid-cols-3',
    skills: [['HTML', FaHtml5, '#E34F26'], ['CSS', FaCss3Alt, '#1572B6'], ['JavaScript (ES6+)', SiJavascript, '#E5B800'],
      ['React.js', SiReact, '#149ECA'], ['Next.js', SiNextdotjs], ['Tailwind CSS', SiTailwindcss, '#06B6D4']],
  },
  {
    title: 'Backend & Database', note: 'Server side and data.',
    span: 'lg:col-span-2', cols: 'grid-cols-1',
    skills: [['Express.js', SiExpress], ['MySQL', SiMysql, '#4479A1'], ['PostgreSQL', SiPostgresql, '#4169E1']],
  },
  {
    title: 'CMS & Tools', note: 'Building, versioning and everyday tooling.',
    span: 'lg:col-span-3', cols: 'grid-cols-1 sm:grid-cols-2',
    skills: [['WordPress (Themes, Plugins, E-Commerce)', FaWordpress, '#21759B'], ['Git', FaGitAlt, '#F05032'],
      ['GitHub', FaGithub], ['Generative AI Tools', FaWandMagicSparkles, '#8B5CF6']],
  },
  {
    title: 'Marketing & Analytics', note: 'Getting found and measuring results.',
    span: 'lg:col-span-3', cols: 'grid-cols-1',
    skills: [['SEO (On-Page & Technical)', FaMagnifyingGlassChart, '#10B981'], ['Google Analytics', SiGoogleanalytics, '#E37400'], ['Meta Ads', FaMeta, '#0866FF']],
  },
]

// cursor ke saath card pe halki roshni
const spotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
}

const Skills = () => (
  <section
    id="skills"
    className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
      [--bg:#fafaff] [--panel:#ffffff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea] [--accent:#4f46e5] [--glow:rgba(79,70,229,0.09)]
      dark:[--bg:#0a0a0a] dark:[--panel:#0f0f0f] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422] dark:[--accent:#ffd60a] dark:[--glow:rgba(255,214,10,0.08)]"
    style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
  >
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&family=Sora:wght@300&display=swap');`}</style>

    <div className="max-w-6xl mx-auto border-x border-[var(--line)] py-14 md:py-20 px-3 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mb-10 md:flex md:items-end md:justify-between gap-8"
      >
        <h2 className="text-[28px] md:text-[38px] font-light tracking-[-0.025em] text-[var(--text)]" style={{ fontFamily: "'Sora', sans-serif" }}>
          Tech Stack
        </h2>
        <p className="mt-2 text-[14px] font-light max-w-sm">The tools I use to build, ship and grow websites.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
            onPointerMove={spotlight}
            className={`group relative flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)] hover:border-[var(--accent)]/50 transition-colors duration-300 ${group.span}`}
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(320px_circle_at_var(--x)_var(--y),var(--glow),transparent_70%)]" />

            <div className="relative p-5 md:p-6">
              <h3 className="text-[17px] font-light text-[var(--text)]" style={{ fontFamily: "'Sora', sans-serif" }}>{group.title}</h3>
              <p className="mt-1 text-[13px] font-light">{group.note}</p>
            </div>

            <ul className={`relative mt-auto grid gap-3 p-5 md:p-6 pt-0 md:pt-0 ${group.cols}`}>
              {group.skills.map(([name, Icon, color]) => (
                <li key={name} className="flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-3 text-[13px] font-light leading-5 text-[var(--text)] transition-transform duration-300 hover:-translate-y-0.5">
                  <Icon size={20} className="shrink-0" style={{ color: color || 'var(--text)' }} />
                  {name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Skills
