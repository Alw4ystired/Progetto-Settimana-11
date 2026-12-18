import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../context/themeContext.js'

// Pulsante per cambiare tema
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const label = isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro'

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
      {isDark ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
    </button>
  )
}

export default ThemeToggle