import { NavLink } from 'react-router'
import { useSelector } from 'react-redux'
import { Navbar, Nav, Container } from 'react-bootstrap'
import SearchForm from './SearchForm.jsx'
import LikedBadge from './LikedBadge.jsx'
import { NAV_ITEMS } from './navItems.js'
import { selectSearch } from '../store/songsSlice.js'
import ThemeToggle from './ThemeToggle.jsx'

// Barra in alto che sostituisce la sidebar sugli schermi piccoli
function MobileNavbar() {
  // L'ultima ricerca fatta, per la voce "Risultati di ricerca"
  const { query: lastQuery } = useSelector(selectSearch)

  return (
    <Navbar className="mobile-navbar d-lg-none" data-bs-theme="dark">
      <Container fluid className="mobile-navbar-inner">
        <Nav className="flex-row flex-wrap column-gap-3">
          {NAV_ITEMS.map(({ to, label, end, showLikedBadge }) => (
            <Nav.Link key={to} as={NavLink} to={to} end={end}>
              {label}
              {showLikedBadge && <LikedBadge />}
            </Nav.Link>
          ))}

          {lastQuery ? (
            <Nav.Link as={NavLink} to={`/search?q=${encodeURIComponent(lastQuery)}`}>
              Risultati di ricerca
            </Nav.Link>
          ) : (
            <span className="nav-link disabled" aria-disabled="true">
              Risultati di ricerca
            </span>
          )}
        </Nav>

        <SearchForm className="mobile-navbar-search" />
        <ThemeToggle />
      </Container>
    </Navbar>
  )
}

export default MobileNavbar
