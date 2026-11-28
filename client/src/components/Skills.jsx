import React from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaReact, FaNodeJs, FaWordpress, FaGitAlt, FaChartLine } from 'react-icons/fa'
import { SiNextdotjs, SiTailwindcss, SiExpress, SiMysql, SiPostgresql } from 'react-icons/si'

const skillGroups = [
  {
    title: "Frontend",
    icon: <FaReact className="text-blue-500 text-3xl mb-4" />,
    skills: ["HTML", "CSS", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS"]
  },
  {
    title: "Backend & Database",
    icon: <FaNodeJs className="text-green-500 text-3xl mb-4" />,
    skills: ["Express.js", "MySQL", "PostgreSQL"]
  },
  {
    title: "CMS & Tools",
    icon: <FaWordpress className="text-blue-400 text-3xl mb-4" />,
    skills: ["WordPress (Themes, Plugins, E-Commerce)", "Git", "GitHub", "Generative AI Tools"]
  },
  {
    title: "Marketing & Analytics",
    icon: <FaChartLine className="text-orange-500 text-3xl mb-4" />,
    skills: ["SEO (On-Page & Technical)", "Google Analytics", "Meta Ads"]
  }
]

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto relative z-10 bg-gray-50 dark:bg-transparent">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary font-semibold tracking-wider uppercase text-sm">02 / My Skills</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white">
          Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Stack</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((group, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            {group.icon}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{group.title}</h3>
            <ul className="space-y-2">
              {group.skills.map((skill, i) => (
                <li key={i} className="text-gray-600 dark:text-gray-400 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
export default Skills