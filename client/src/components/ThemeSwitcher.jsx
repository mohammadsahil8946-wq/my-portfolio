import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi'
import { motion } from 'framer-motion'

const ThemeSwitcher = () => {
  const { isDark, toggleTheme } = useContext(ThemeContext)

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl text-gray-800 dark:text-yellow-400 transition-colors duration-300"
      aria-label="Toggle Theme"
    >
      {isDark ? <HiOutlineSun size={24} /> : <HiOutlineMoon size={24} />}
    </motion.button>
  )
}

export default ThemeSwitcher