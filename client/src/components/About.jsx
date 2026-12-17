import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaWordpress, FaMeta, FaMagnifyingGlassChart, FaWandMagicSparkles } from 'react-icons/fa6'
import { SiJavascript, SiReact, SiNextdotjs, SiTailwindcss, SiExpress, SiMysql, SiPostgresql, SiGoogleanalytics } from 'react-icons/si'

// [naam, logo, brand color] - color khali ho to text color lagega
const skills = {
  'Frontend': [
    ['HTML', FaHtml5, '#E34F26'], ['CSS', FaCss3Alt, '#1572B6'], ['JavaScript (ES6+)', SiJavascript, '#E5B800'],
    ['React.js', SiReact, '#149ECA'], ['Next.js', SiNextdotjs], ['Tailwind CSS', SiTailwindcss, '#06B6D4'],
  ],
  'Backend & Database': [
    ['Express.js', SiExpress], ['MySQL', SiMysql, '#4479A1'], ['PostgreSQL', SiPostgresql, '#4169E1'],
  ],
  'CMS & Tools': [
    ['WordPress (Themes, Plugins, E-Commerce)', FaWordpress, '#21759B'], ['Git', FaGitAlt, '#F05032'], ['GitHub', FaGithub], ['Generative AI Tools', FaWandMagicSparkles, '#8B5CF6'],
  ],
  'Marketing & Analytics': [
    ['SEO (On-Page & Technical)', FaMagnifyingGlassChart, '#10B981'], ['Google Analytics', SiGoogleanalytics, '#E37400'], ['Meta Ads', FaMeta, '#0866FF'],
  ],
}
const allSkills = Object.values(skills).flat()

const skillCode = Object.entries(skills)
  .map(([group, list]) => `  '${group}': [\n${list.map(([n]) => `    '${n.split(' (')[0]}',`).join('\n')}\n  ],`)
  .join('\n')

const tabs = [
  {
    id: 'about', label: 'About Me', file: 'about.js',
    code: `const developer = {
  role: 'Web Developer',
  basedIn: 'Jabalpur',
  focus: 'scalable web solutions',
  seeking: 'Web Developer role',
}

export default developer`,
  },
  {
    id: 'experience', label: 'Experience', file: 'experience.js',
    code: `const experience = {
  years: '1+',
  websitesDelivered: 250,
  platform: 'WordPress',
  contributedTo: ['B2B SaaS projects'],
}

// SEO + Google Analytics skills
export default experience`,
  },
  { id: 'skills', label: 'Skills', file: 'skills.js', code: `const skills = {\n${skillCode}\n}\n\nexport default skills` },
]

const Code = ({ code }) => (
  <pre className="overflow-x-auto py-4 text-[12px] md:text-[13px] leading-6" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
    {code.split('\n').map((line, i) => (
      <div key={i} className="flex pr-4">
        <span className="w-10 shrink-0 select-none text-right pr-4 opacity-40">{i + 1}</span>
        <code className="whitespace-pre">
          {line.split(/(\/\/.*|'[^']*'|\b(?:const|export|default)\b|\b\d+\b|\b\w+(?=:))/g).map((t, j) => {
            const color = t.startsWith('//') ? 'text-gray-400 dark:text-gray-500'
              : t.startsWith("'") ? 'text-emerald-700 dark:text-emerald-300'
              : /^(const|export|default)$/.test(t) ? 'text-fuchsia-700 dark:text-pink-400'
              : /^\d+$/.test(t) ? 'text-orange-600 dark:text-orange-300'
              : j % 2 ? 'text-sky-700 dark:text-sky-300' : ''
            return <span key={j} className={color}>{t}</span>
          })}
        </code>
      </div>
    ))}
  </pre>
)

const Text = ({ title, children }) => (
  <div className="p-6 md:p-8 space-y-4">
    <h3 className="text-[19px] md:text-[22px] font-light text-[var(--text)]" style={{ fontFamily: "'Sora', sans-serif" }}>{title}</h3>
    {children}
  </div>
)

const Stats = () => (
  <div className="grid grid-cols-2 border border-[var(--line)] rounded-lg divide-x divide-[var(--line)]">
    {[['1+', 'Years Experience'], ['250+', 'Projects Delivered']].map(([n, l]) => (
      <div key={l} className="p-4">
        <p className="text-2xl font-light text-[var(--accent)]">{n}</p>
        <p className="text-[12px] mt-1">{l}</p>
      </div>
    ))}
  </div>
)

const About = () => {
  const [active, setActive] = useState('about')
  const tab = tabs.find((t) => t.id === active)

  return (
    <section
      id="about"
      className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
        [--bg:#fafaff] [--panel:#ffffff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea] [--accent:#4f46e5]
        dark:[--bg:#0a0a0a] dark:[--panel:#0f0f0f] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422] dark:[--accent:#ffd60a]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&family=Manrope:wght@300;400&family=Sora:wght@300&display=swap');`}</style>

      <div className="max-w-6xl mx-auto border-x border-[var(--line)]">
        {/* Hero aur About ke beech ki logo strip */}
        <ul className="grid grid-cols-4 md:grid-cols-8 gap-px bg-[var(--line)] border-b border-[var(--line)]">
          {allSkills.map(([name, Icon]) => (
            <li key={name} title={name} className="flex justify-center py-5 bg-[var(--bg)] hover:text-[var(--accent)] transition-colors">
              <Icon size={20} aria-label={name} />
            </li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center py-14 md:py-20 px-4 border-b border-[var(--line)]"
        >
          <h2 className="text-[28px] md:text-[38px] font-light tracking-[-0.025em] text-[var(--text)]" style={{ fontFamily: "'Sora', sans-serif" }}>
            Know Who I Am
          </h2>
          <p className="mt-2 text-[14px] font-light">Based in Jabalpur, building scalable web solutions.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="p-3 md:p-8"
        >
          <div className="border border-[var(--line)] rounded-xl overflow-hidden bg-[var(--panel)]">
            <div role="tablist" className="flex overflow-x-auto border-b border-[var(--line)]">
              {tabs.map((t) => (
                <button
                  key={t.id} role="tab" type="button" aria-selected={active === t.id} onClick={() => setActive(t.id)}
                  className={`shrink-0 flex-1 md:flex-none px-5 md:px-8 py-3.5 text-[13px] border-r border-[var(--line)] border-b-2 transition-colors ${
                    active === t.id ? 'border-b-[var(--accent)] text-[var(--text)]' : 'border-b-transparent hover:text-[var(--text)]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* height content ke hisaab se, scroll page ke saath */}
              <div key={active} role="tabpanel" className="min-w-0 text-[14px] font-light leading-7">
                {active === 'about' && (
                  <Text title="Based in Jabalpur, building scalable web solutions.">
                    <p>I am a Web Developer with 1+ year of hands-on experience in WordPress, React.js, Next.js, and modern front-end technologies (HTML, CSS, JavaScript, Tailwind CSS), backed by SEO and Google Analytics skills. I have delivered 250+ WordPress websites and contributed to B2B SaaS projects.</p>
                    <p>I am seeking a Web Developer role to build high-quality, scalable websites and deliver impactful digital solutions.</p>
                    <Stats />
                  </Text>
                )}
                {active === 'experience' && (
                  <Text title="Web Developer, 1+ year">
                    <p>Hands-on experience in WordPress, React.js, Next.js and modern front-end technologies, backed by SEO and Google Analytics skills.</p>
                    <ul className="border border-[var(--line)] rounded-lg divide-y divide-[var(--line)]">
                      <li className="p-4">250+ Websites delivered successfully with WordPress.</li>
                      <li className="p-4">Contributed to B2B SaaS projects.</li>
                    </ul>
                    <Stats />
                  </Text>
                )}
                {active === 'skills' && Object.entries(skills).map(([group, list]) => (
                  <div key={group} className="border-b border-[var(--line)]">
                    <h4 className="px-5 py-3 text-[13px] text-[var(--text)] border-b border-[var(--line)]">{group}</h4>
                    <ul className="grid grid-cols-2 gap-px bg-[var(--line)]">
                      {list.map(([name, Icon, color]) => (
                        <li key={name} className="flex items-center gap-3 px-5 py-3 bg-[var(--panel)] text-[13px] leading-5">
                          <Icon size={20} className="shrink-0" style={{ color: color || 'var(--text)' }} />
                          {name}
                        </li>
                      ))}
                      {list.length % 2 === 1 && <li aria-hidden="true" className="bg-[var(--panel)]" />}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="min-w-0 flex flex-col border-t lg:border-t-0 lg:border-l border-[var(--line)] bg-[var(--bg)]">
                <p className="px-5 py-2.5 text-[12px] border-b border-[var(--line)]">{tab.file}</p>
                <div key={tab.id}>
                  <Code code={tab.code} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
