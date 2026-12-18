import ThemeToggle from './ThemeToggle.jsx'

// Voci della navbar in alto (non portano da nessuna parte)
const TOPBAR_LINKS = ['Di tendenza', 'Podcast', 'Generi', 'Nuove uscite', 'Scopri']

function TopBar() {
  return (
    // d-none d-lg-flex per nascondere sotto i 992px, dove c'è già la barra mobile
    <header className="topbar d-none d-lg-flex">
      <nav className="topbar-nav" aria-label="Sezioni in evidenza">
        {/* Sono <button> e non <a> perché non hanno una destinazione: così non c'è un href finto */}
        {TOPBAR_LINKS.map((label) => (
          <button key={label} type="button" className="topbar-link">
            {label}
          </button>
        ))}
      </nav>

      <ThemeToggle />
    </header>
  )
}

export default TopBar