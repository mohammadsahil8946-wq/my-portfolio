import React from 'react'
import { useTheme, themes } from '../context/ThemeContext'

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme()
  return (
    <div className="theme-switcher" title="Switch theme color">
      {Object.keys(themes).map(key => (
        <button
          key={key}
          className={theme === key ? 'active' : ''}
          style={{ background: themes[key].primary, color: themes[key].primary }}
          onClick={() => setTheme(key)}
          aria-label={`${themes[key].name} theme`}
        />
      ))}
    </div>
  )
}

export default ThemeSwitcher
