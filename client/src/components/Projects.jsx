import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: "Solarising — Solar Energy Landing Page",
    desc: "A modern, responsive landing page for a solar energy company. Features smooth scroll animations with Lenis, interactive savings visualizations, and a clean, professional UI.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Lenis", "Framer Motion"],
    github: "https://github.com/mohammadsahil8946-wq", // Agar specific repo link ho toh yahan daal do
    live: "https://solarising-portfolio.vercel.app/"
  },
  {
    title: "E-Learning Platform",
    desc: "Developing an e-learning web application for managing courses and users. Integrated AI coding agents using Gemini API and Grok API.",
    tech: ["React.js (Vite)", "Express.js", "PostgreSQL", "Gemini API", "Grok API"],
    github: "https://github.com/mohammadsahil8946-wq", 
    live: "#" 
  },
  {
    title: "IT Department Website",
    desc: "Built a department website with dynamic feedback forms, an admin panel, and MySQL database integration.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
    github: "https://github.com/mohammadsahil8946-wq",
    live: "https://www.it2025.itbotzjbp.in/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary font-semibold tracking-wider uppercase text-sm">03 / My Work</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Projects</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
            className="group relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)]"
          >
            <div className="flex justify-end gap-4 mb-4 text-gray-500 dark:text-gray-400">
              <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <FaGithub size={22} />
              </a>
              {project.live !== "#" && (
                <a href={project.live} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                  <FaExternalLinkAlt size={20} />
                </a>
              )}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {project.desc}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tech.map((tech, i) => (
                <span key={i} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
export default Projects