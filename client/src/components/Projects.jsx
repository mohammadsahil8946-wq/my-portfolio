import React, { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa6'
import { FiArrowUpRight } from 'react-icons/fi'

const GITHUB = 'https://github.com/mohammadsahil8946-wq'

// image (optional): public folder me screenshot rakh ke path do, e.g. '/projects/elearning.png'
const projects = [
  {
    title: 'E-Learning Platform', status: 'Live', image: '',
    desc: 'A web application for managing courses and users, with AI coding agents integrated using the Gemini and Grok APIs.',
    tech: ['React.js (Vite)', 'Express.js', 'PostgreSQL', 'Gemini API', 'Grok API'],
    live: 'https://e-learning-web-five.vercel.app/', github: '',
  },
  {
    title: 'Solarising: Solar Energy Landing Page', status: 'Live', image: '',
    desc: 'A responsive landing page for a solar energy company with smooth Lenis scrolling, interactive savings visualizations and a clean UI.',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Lenis', 'Framer Motion'],
    live: 'https://solarising-portfolio.vercel.app/', github: `${GITHUB}/solarising-portfolio`,
  },
  {
    title: 'IT Department Website', status: 'Live', image: '',
    desc: 'A department website with dynamic feedback forms, an admin panel and MySQL database integration.',
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    live: 'https://www.it2025.itbotzjbp.in/', github: `${GITHUB}/IT-Department-Website-`,
  },
  {
    title: 'SEO Optimizer', status: 'In progress',
    desc: 'A tool that uses different adapters to check an existing website, find where its SEO is lacking and work out how to improve it.',
    tech: ['SEO Audit', 'Adapters'],
    live: '', github: '', // repo link yahan daalo
    flow: ['Existing website', 'Adapters check it', 'SEO gaps found', 'Ways to improve'],
  },
]

// Browser frame: screenshot ho to wo, warna live site ka preview
const Preview = ({ project }) => {
  const boxRef = useRef(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    if (!boxRef.current) return
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / 1280))
    observer.observe(boxRef.current)
    return () => observer.disconnect()
  }, [])

  const address = project.live ? new URL(project.live).hostname : 'in development'

  return (
    <div className="overflow-hidden rounded-md border border-[var(--line)] bg-[var(--bg)]">
      <div className="flex items-center gap-1.5 border-b border-[var(--line)] px-3 py-2">
        {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-[var(--line)]" />)}
        <span className="ml-3 truncate text-[11px]">{address}</span>
      </div>
      <div ref={boxRef} className="relative aspect-[16/10] overflow-hidden">
        {project.flow ? (
          <ol className="absolute inset-0 flex flex-col justify-center gap-2 px-6 sm:px-10">
            {project.flow.map((step, i) => (
              <motion.li
                key={step} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.2 }}
                className="rounded border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-[12px] text-[var(--text)]"
              >
                {step}
              </motion.li>
            ))}
          </ol>
        ) : project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
        ) : (
          <iframe
            src={project.live} title={`${project.title} preview`} loading="lazy" tabIndex={-1} sandbox="allow-scripts allow-same-origin"
            className="pointer-events-none absolute left-0 top-0 h-[800px] w-[1280px] max-w-none origin-top-left border-0"
            style={{ transform: `scale(${scale})` }}
          />
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="absolute inset-0" />
        )}
      </div>
    </div>
  )
}

const button = 'inline-flex h-10 items-center gap-2 rounded-md px-4 text-[13px] transition'

const STACK = '(min-width: 1024px) and (min-height: 640px)'

// Sticky card: agla card upar aata hai to pichla thoda chhota ho jata hai
const Card = ({ project, index, progress, stacked }) => {
  const total = projects.length
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.035])

  return (
    <motion.article
      style={{ scale: stacked ? scale : 1, '--top': `${96 + index * 16}px` }}
      className="group grid w-[86%] shrink-0 snap-center content-start overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel)] sm:w-[70%]
        [@media(min-width:1024px)_and_(min-height:640px)]:sticky [@media(min-width:1024px)_and_(min-height:640px)]:top-[var(--top)]
        [@media(min-width:1024px)_and_(min-height:640px)]:mb-10 [@media(min-width:1024px)_and_(min-height:640px)]:w-full
        [@media(min-width:1024px)_and_(min-height:640px)]:origin-top [@media(min-width:1024px)_and_(min-height:640px)]:grid-cols-12"
    >
            <div className={`p-3 md:p-6 [@media(min-width:1024px)_and_(min-height:640px)]:col-span-7`}>
              <Preview project={project} />
            </div>

            <div className="flex flex-col justify-center p-5 md:p-7 [@media(min-width:1024px)_and_(min-height:640px)]:col-span-5">
              <p className="flex items-center gap-2 text-[12px]">
                <span className={`h-1.5 w-1.5 rounded-full ${project.status === 'Live' ? 'bg-emerald-500' : 'bg-amber-500 motion-safe:animate-pulse'}`} />
                {project.status}
              </p>
              <h3 className="mt-3 text-[21px] md:text-[25px] font-light leading-snug text-[var(--text)]" style={{ fontFamily: "'Sora', sans-serif" }}>
                {project.title}
              </h3>
              <p className="mt-3 text-[14px] font-light leading-7">{project.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="rounded border border-[var(--line)] px-2.5 py-1 text-[11px]">{t}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className={`${button} bg-[var(--accent)] text-[var(--on)] hover:brightness-110`}>
                    Live site <FiArrowUpRight size={15} />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className={`${button} border border-[var(--line)] text-[var(--text)] hover:border-[var(--accent)]`}>
                    <FaGithub size={15} /> Code
                  </a>
                )}
              </div>
            </div>
    </motion.article>
  )
}

const Projects = () => {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })
  const reduced = useReducedMotion()
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(STACK)
    const update = () => setWide(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const stacked = wide && !reduced

  return (
  <MotionConfig reducedMotion="user">
    <section
      id="projects"
      className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
        [--bg:#fafaff] [--panel:#ffffff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea] [--accent:#4f46e5] [--on:#ffffff]
        dark:[--bg:#0a0a0a] dark:[--panel:#0f0f0f] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422] dark:[--accent:#ffd60a] dark:[--on:#0a0a0a]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&family=Sora:wght@300&display=swap');`}</style>

      <div className="max-w-6xl mx-auto border-x border-[var(--line)]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="px-4 md:px-8 py-14 md:py-20 text-[28px] md:text-[38px] font-light tracking-[-0.025em] text-[var(--text)] border-b border-[var(--line)]"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          Featured Projects
        </motion.h2>

        <div ref={listRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-4 [@media(min-width:1024px)_and_(min-height:640px)]:block [@media(min-width:1024px)_and_(min-height:640px)]:overflow-visible md:p-8">
          {projects.map((project, index) => (
            <Card key={project.title} project={project} index={index} progress={scrollYProgress} stacked={stacked} />
          ))}
        </div>
        <p className="pb-6 text-center text-[12px] [@media(min-width:1024px)_and_(min-height:640px)]:hidden">Swipe to see more projects</p>
      </div>
    </section>
  </MotionConfig>
  )
}

export default Projects
