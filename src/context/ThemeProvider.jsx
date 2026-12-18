import { useLayoutEffect, useState } from 'react'
import { ThemeContext } from './themeContext.js'

// Provider del tema chiaro/scuro
// Il tema vive in un Context e non in Redux: serve solo all'aspetto, non ai dati dell'app
const THEME_KEY = 'theme'

// Legge il tema salvato; se manca o è strano si parte dallo scuro
const readStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
  } catch (error) {
    console.warn('Impossibile leggere il tema salvato', error)
    return 'dark'
  }
}

function ThemeProvider({ children }) {
  // Passare una funzione a useState la fa girare una volta sola, al primo render
  const [theme, setTheme] = useState(readStoredTheme)

  // useLayoutEffect gira prima che il browser disegni la pagina, quindi il tema salvato si applica senza il lampo dello sfondo scuro
  // Ogni volta che il tema cambia (e all'avvio): lo scrive sulla pagina e lo salva
  useLayoutEffect(() => {
    // data-bs-theme serve a Bootstrap, data-theme al mio CSS
    document.documentElement.setAttribute('data-bs-theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch (error) {
      console.warn('Impossibile salvare il tema', error)
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export default ThemeProvider
