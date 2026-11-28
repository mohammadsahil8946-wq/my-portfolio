import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary font-semibold tracking-wider uppercase text-sm">01 / About Me</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white">
          Know Who I <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Am</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-4 rounded-3xl overflow-hidden">
            <div className="aspect-square rounded-2xl bg-gray-200 dark:bg-gray-800 flex flex-col items-center justify-center p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">250+ Websites</h3>
              <p className="text-gray-500">Delivered successfully</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            Based in Jabalpur, building scalable web solutions.
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            I am a Web Developer with 1+ year of hands-on experience in WordPress, React.js, Next.js, and modern front-end technologies (HTML, CSS, JavaScript, Tailwind CSS), backed by SEO and Google Analytics skills. I have delivered 250+ WordPress websites and contributed to B2B SaaS projects.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            I am seeking a Web Developer role to build high-quality, scalable websites and deliver impactful digital solutions.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-4 rounded-xl text-center">
              <h4 className="text-3xl font-bold text-primary">1+</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Years Experience</p>
            </div>
            <div className="bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-4 rounded-xl text-center">
              <h4 className="text-3xl font-bold text-primary">250+</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Projects Delivered</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
export default About