import React, { useEffect } from 'react'
import Lenis from 'lenis'
import { ThemeProvider } from './context/ThemeContext' 
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeSwitcher from './components/ThemeSwitcher'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <ThemeProvider>
      {/* Yahan light/dark dono ke liye classes lagadi hain */}
      <div className="bg-light dark:bg-dark text-gray-900 dark:text-white min-h-screen font-sans selection:bg-primary selection:text-white transition-colors duration-300">
        <Navbar />
        <ThemeSwitcher />
        <main>
          <Hero />
          {/* Baaki components */}
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App