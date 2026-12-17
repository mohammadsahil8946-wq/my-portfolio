import React from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaWordpress, FaCode, FaLayerGroup, FaMagnifyingGlassChart, FaMeta } from 'react-icons/fa6'
import { SiJavascript, SiReact } from 'react-icons/si'

const stack = [['HTML', FaHtml5, '#E34F26'], ['CSS', FaCss3Alt, '#1572B6'], ['JavaScript', SiJavascript, '#E5B800'], ['React.js', SiReact, '#149ECA'], ['WordPress', FaWordpress, '#21759B']]

// span = desktop pe width (6 column grid)
const work = [
  { Icon: FaCode, title: 'Coded websites', span: 'md:col-span-3',
    text: 'Developed websites from code with HTML, CSS, JavaScript and React, with responsive layouts.' },
  { Icon: FaWordpress, title: 'WordPress websites', span: 'md:col-span-3',
    text: 'Delivered 250+ e-commerce and informational websites, customizing themes and plugins to client requirements.' },
  { Icon: FaLayerGroup, title: 'B2B SaaS', span: 'md:col-span-2',
    text: 'Contributed to development and client requirements on B2B SaaS projects.' },
  { Icon: FaMagnifyingGlassChart, title: 'SEO & analytics', span: 'md:col-span-2',
    text: 'Applied on-page and technical SEO and tracked performance with Google Analytics.' },
  { Icon: FaMeta, title: 'Meta Ads', span: 'md:col-span-2',
    text: 'Ran campaigns focused on lead generation and sales.' },
]

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }
const sora = { fontFamily: "'Sora', sans-serif" }

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&family=Sora:wght@200;300&display=swap');
#experience ::selection { background: #4f46e5; color: #fff; -webkit-text-fill-color: #fff; }
.dark #experience ::selection { background: #ffd60a; color: #0a0a0a; -webkit-text-fill-color: #0a0a0a; }
@keyframes exp-spin { to { transform: rotate(360deg); } }
@keyframes exp-slide { to { transform: translateX(-50%); } }
.exp-beam { animation: exp-spin 6s linear infinite; }
.exp-track { animation: exp-slide 22s linear infinite; }
.exp-track:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .exp-beam, .exp-track { animation: none; } }
`

// cursor ke saath card pe roshni
const spotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
}

const Experience = () => (
  <MotionConfig reducedMotion="user">
    <section
      id="experience"
      className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
        [--bg:#fafaff] [--panel:#ffffff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea] [--accent:#4f46e5] [--glow:rgba(79,70,229,0.12)]
        dark:[--bg:#0a0a0a] dark:[--panel:#0f0f0f] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422] dark:[--accent:#ffd60a] dark:[--glow:rgba(255,214,10,0.11)]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{css}</style>

      <div className="max-w-6xl mx-auto border-x border-[var(--line)] py-14 md:py-20 px-3 md:px-8">
        <motion.h2 {...reveal} className="mb-10 text-[28px] md:text-[38px] font-light tracking-[-0.025em] text-[var(--text)]" style={sora}>
          Work Experience
        </motion.h2>

        {/* Highlight banner: ghoomta hua border */}
        <motion.div {...reveal} className="relative overflow-hidden rounded-2xl bg-[var(--line)] p-px">
          <div aria-hidden="true" className="exp-beam pointer-events-none absolute -inset-[150%] bg-[conic-gradient(from_0deg,transparent_0_78%,var(--accent)_92%,transparent_100%)]" />
          <div className="relative grid md:grid-cols-[auto_1fr] rounded-[15px] bg-[var(--panel)]">
            <div className="flex items-end justify-center gap-3 border-b md:border-b-0 md:border-r border-[var(--line)] px-8 py-8 md:px-14">
              <motion.span
                initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }}
                className="text-[120px] md:text-[170px] leading-[0.85] font-extralight text-[var(--accent)]" style={sora}
              >
                1
              </motion.span>
              <span className="pb-2 text-[20px] md:text-[26px] font-light text-[var(--text)]" style={sora}>Year</span>
            </div>

            <div className="flex flex-col justify-center p-6 md:p-10">
              <h3 className="text-[28px] md:text-[42px] font-light leading-tight tracking-[-0.03em] text-[var(--text)]" style={sora}>
                Frontend Developer
              </h3>
              <p className="mt-2 text-[15px] md:text-[17px] text-[var(--accent)]">MBG Card Company, Jabalpur</p>
              <p className="mt-4 max-w-md text-[14px] font-light leading-7">
                Building websites with HTML, CSS, JavaScript, React and WordPress.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Chalti hui tech strip */}
        <div className="my-4 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)] py-4">
          <div className="exp-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
                {[...stack, ...stack].map(([name, Icon, color], i) => (
                  <li key={i} className="flex items-center gap-2 px-7 text-[13px] text-[var(--text)]">
                    <Icon size={18} style={{ color }} />
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-6 gap-4">
          {work.map(({ Icon, title, text, span }, i) => (
            <motion.article
              key={title} {...reveal} whileHover={{ y: -6 }} transition={{ delay: i * 0.08 }}
              onPointerMove={spotlight}
              className={`group relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors hover:border-[var(--accent)] ${span}`}
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(300px_circle_at_var(--x)_var(--y),var(--glow),transparent_70%)]" />
              <div className="relative">
                <span className="inline-flex rounded-lg border border-[var(--line)] p-3 text-[var(--accent)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <h4 className="mt-4 text-[17px] font-light text-[var(--text)]" style={sora}>{title}</h4>
                <p className="mt-2 text-[13px] font-light leading-6">{text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </MotionConfig>
)

export default Experience
