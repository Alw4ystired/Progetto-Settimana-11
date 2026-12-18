import { createContext, useContext } from 'react'

// Context del tema e hook per leggerlo
// Sta in un file .js a parte per tenere il Provider da solo nel suo file
export const ThemeContext = createContext(null)

// Nei componenti basta: const { theme, toggleTheme } = useTheme()
export const useTheme = () => useContext(ThemeContext)
