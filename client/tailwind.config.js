/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgMain: 'rgb(var(--bg-main) / <alpha-value>)',
        navSurface: 'rgb(var(--nav-surface) / <alpha-value>)',
        textMain: 'rgb(var(--text-main) / <alpha-value>)',
        textSec: 'rgb(var(--text-sec) / <alpha-value>)',
        borderColor: 'rgb(var(--border-color) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Geist Sans', 'Inter', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}