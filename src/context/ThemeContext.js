import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('pink')

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'pink'
    setTheme(saved)
    document.body.className = saved
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'pink' ? 'purple' : 'pink'
    setTheme(newTheme)
    document.body.className = newTheme
    localStorage.setItem('theme', newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
