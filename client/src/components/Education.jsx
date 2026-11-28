import React from 'react'
import { motion } from 'framer-motion'

const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech), CSE",
    institution: "Kala Niketan Polytechnic, Jabalpur",
    date: "Expected 2027",
    score: "CGPA: 7.00 (Currently in 5th Sem)"
  },
  {
    degree: "Diploma, Information Technology",
    institution: "Kala Niketan Polytechnic, Jabalpur",
    date: "2022 - 2025",
    score: "CGPA: 7.25"
  },
  {
    degree: "Higher Secondary (12th), M.P. Board",
    institution: "M.P. Board",
    date: "2022",
    score: "77.40%"
  },
  {
    degree: "Secondary (10th), M.P. Board",
    institution: "M.P. Board",
    date: "2020",
    score: "66.80%"
  }
]

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 max-w-7xl mx-auto relative z-10 bg-gray-50 dark:bg-transparent">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary font-semibold tracking-wider uppercase text-sm">05 / Education</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white">
          Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Background</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {educationData.map((edu, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{edu.degree}</h3>
              <p className="text-primary font-medium mb-2">{edu.institution}</p>
            </div>
            <div className="flex justify-between items-center mt-4 text-sm text-gray-600 dark:text-gray-400">
              <span className="bg-gray-100 dark:bg-white/10 px-3 py-1 rounded-md">{edu.date}</span>
              <span className="font-semibold">{edu.score}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
export default Education