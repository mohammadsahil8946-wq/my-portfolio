import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const themes = {
  red:   { primary: '#ff2e3d', glow: 'rgba(255,46,61,0.5)',  soft: 'rgba(255,46,61,0.12)',  name: 'Red'   },
  green: { primary: '#22ff88', glow: 'rgba(34,255,136,0.5)', soft: 'rgba(34,255,136,0.12)', name: 'Green' },
  blue:  { primary: '#2e9bff', glow: 'rgba(46,155,255,0.5)', soft: 'rgba(46,155,255,0.12)', name: 'Blue'  },
  pink:  { primary: '#ff4fb4', glow: 'rgba(255,79,180,0.5)', soft: 'rgba(255,79,180,0.12)', name: 'Pink'  }
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('red')

  useEffect(() => {
    const t = themes[theme]
    document.documentElement.style.setProperty('--accent', t.primary)
    document.documentElement.style.setProperty('--accent-glow', t.glow)
    document.documentElement.style.setProperty('--accent-soft', t.soft)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
