import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary font-semibold tracking-wider uppercase text-sm">04 / Experience</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white">
          Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">History</span>
        </h2>
      </motion.div>

      <div className="relative border-l border-gray-300 dark:border-white/20 ml-4 md:ml-0">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="mb-10 ml-8 md:ml-12 relative"
        >
          {/* Timeline Dot */}
          <span className="absolute -left-[41px] md:-left-[57px] top-1 h-5 w-5 rounded-full bg-primary ring-4 ring-white dark:ring-dark"></span>
          
          <div className="bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-6 md:p-8 rounded-2xl">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Web Developer</h3>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-2 mb-4">
              <span className="text-primary font-medium">MBG Card Company, Jabalpur</span>
              <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-white/10 px-3 py-1 rounded-full mt-2 md:mt-0">2024 - Present</span>
            </div>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400 text-sm md:text-base">
              <li className="flex gap-3"><span className="text-primary mt-1">▹</span> Built and delivered 250+ WordPress websites (e-commerce and informational) for clients.</li>
              <li className="flex gap-3"><span className="text-primary mt-1">▹</span> Contributed to development and client requirements on B2B SaaS projects.</li>
              <li className="flex gap-3"><span className="text-primary mt-1">▹</span> Customized themes and plugins as per client requirements using HTML, CSS, and JavaScript.</li>
              <li className="flex gap-3"><span className="text-primary mt-1">▹</span> Applied on-page and technical SEO and tracked performance with Google Analytics to improve search rankings.</li>
              <li className="flex gap-3"><span className="text-primary mt-1">▹</span> Ran Meta Ads campaigns focused on lead generation and sales.</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
export default Experience