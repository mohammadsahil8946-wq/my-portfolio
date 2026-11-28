import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-white/10 py-12 relative z-10 bg-white dark:bg-dark">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center gap-6">
        
        <div className="flex gap-6">
          <a href="https://github.com/mohammadsahil8946-wq" target="_blank" rel="noreferrer" className="p-3 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all text-gray-700 dark:text-gray-300">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/mo-sahil-52073224a/" target="_blank" rel="noreferrer" className="p-3 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all text-gray-700 dark:text-gray-300">
            <FaLinkedin size={20} />
          </a>
          <a href="mailto:mohammadsahil8946@gmail.com" className="p-3 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-primary hover:text-white transition-all text-gray-700 dark:text-gray-300">
            <FaEnvelope size={20} />
          </a>
        </div>

        <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Mo Sahil. All rights reserved.</p>
          <p className="mt-1">Built with React, Three.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
export default Footer