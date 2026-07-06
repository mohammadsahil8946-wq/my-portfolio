import React from 'react'
import { motion } from 'framer-motion'
import WebCard from './WebCard'
import {
  FaHtml5, FaCss3Alt, FaJs, FaWordpress, FaWhatsapp, FaGitAlt, FaPalette
} from 'react-icons/fa'
import {
  SiCanva, SiSemrush, SiWoocommerce
} from 'react-icons/si'
import {
  HiOutlineCog, HiOutlineSparkles, HiOutlineCode, HiOutlineUsers, HiOutlineShare
} from 'react-icons/hi'

// Each skill is a card with an icon — NO IMAGES, only icons (per requirement)
const skills = [
  { icon: <FaHtml5 />,            name: 'HTML5',                 desc: 'Markup'    },
  { icon: <FaCss3Alt />,          name: 'CSS3',                  desc: 'Styling'   },
  { icon: <FaJs />,               name: 'JavaScript',            desc: 'Logic'     },
  { icon: <FaWordpress />,        name: 'WordPress',             desc: 'CMS'       },
  { icon: <SiWoocommerce />,      name: 'Themes & Plugins',      desc: 'Custom'    },
  { icon: <HiOutlineCog />,       name: 'e-Commerce',            desc: 'Stores'    },
  { icon: <SiSemrush />,          name: 'SEO Optimization',      desc: 'Rankings'  },
  { icon: <HiOutlineSparkles />,  name: 'AI Website Generation', desc: 'Workflow'  },
  { icon: <FaWhatsapp />,         name: 'WhatsApp API',          desc: 'Automate'  },
  { icon: <HiOutlineCode />,      name: '3rd-Party APIs',        desc: 'Integrate' },
  { icon: <HiOutlineShare />,     name: 'Social Automation',     desc: 'Reach'     },
  { icon: <HiOutlineUsers />,     name: 'CRM Onboarding',        desc: 'Clients'   },
  { icon: <SiCanva />,            name: 'Canva & Graphics',      desc: 'Design'    },
  { icon: <FaGitAlt />,           name: 'Git & Versioning',      desc: 'Control'   },
]

const Skills = () => {
  return (
    <section id="skills" style={{ background: 'var(--bg-2)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">02 / Technical Stack</span>
        <h2 className="section-title">
          What I Build <span className="accent">With</span>
        </h2>
      </motion.div>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
          >
            <WebCard className="skill-card">
              <div className="skill-icon">{s.icon}</div>
              <div>
                <div className="skill-name">{s.name}</div>
                <div className="skill-desc">// {s.desc}</div>
              </div>
            </WebCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
