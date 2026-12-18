import { Link, NavLink } from 'react-router'
import { FaSpotify, FaHeart } from 'react-icons/fa'
import { GoHomeFill } from 'react-icons/go'
import SearchForm from './SearchForm.jsx'

function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo e voce "Home" portano alla stessa rotta "/" */}
      <Link to="/" className="sidebar-logo">
        <FaSpotify aria-hidden="true" />
        <span>Spotify</span>
      </Link>

      {/* NavLink aggiunge da solo la classe "active" alla pagina corrente.
          "end" serve su "/": senza, Home risulterebbe attiva su ogni pagina */}
      <nav className="sidebar-nav" aria-label="Navigazione principale">
        <NavLink to="/" end className="sidebar-link">
          <GoHomeFill aria-hidden="true" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/preferiti" className="sidebar-link">
          <FaHeart aria-hidden="true" />
          <span>Preferiti</span>
        </NavLink>
      </nav>

      <SearchForm />
    </aside>
  )
}

export default Sidebar
