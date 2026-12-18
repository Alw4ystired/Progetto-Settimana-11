import { Link, NavLink } from 'react-router'
import { FaSpotify } from 'react-icons/fa'
import SearchForm from './SearchForm.jsx'
import LikedBadge from './LikedBadge.jsx'
import { NAV_ITEMS } from './navItems.js'

function Sidebar() {
  return (
    // "d-none d-lg-flex": nascosta sotto i 992px, flex da lg in su
    <aside className="sidebar d-none d-lg-flex">
      {/* Logo e voce "Home" portano alla stessa rotta "/" */}
      <Link to="/" className="sidebar-logo">
        <FaSpotify aria-hidden="true" />
        <span>Spotify</span>
      </Link>

      {/* NavLink aggiunge da solo la classe "active" alla pagina corrente */}
      <nav className="sidebar-nav" aria-label="Navigazione principale">
        {/* icon: Icon rinomina la proprietà con la maiuscola: JSX tratta come componente solo un nome che inizia con la maiuscola */}
        {NAV_ITEMS.map(({ to, label, icon: Icon, end, showLikedBadge }) => (
          <NavLink key={to} to={to} end={end} className="sidebar-link">
            <Icon aria-hidden="true" />
            <span>{label}</span>
            {showLikedBadge && <LikedBadge />}
          </NavLink>
        ))}
      </nav>

      <SearchForm />

      <div className="sidebar-auth">
        <button type="button" className="sidebar-signup">
          Registrati
        </button>
        <button type="button" className="sidebar-login">
          Accedi
        </button>

        {/* sono <button> e non <a> perché non hanno una destinazione */}
        <nav className="sidebar-legal" aria-label="Informazioni legali">
          <button type="button" className="sidebar-legal-link">
            Cookie Policy
          </button>
          <span aria-hidden="true">|</span>
          <button type="button" className="sidebar-legal-link">
            Privacy
          </button>
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
