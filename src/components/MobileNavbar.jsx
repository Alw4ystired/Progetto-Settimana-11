import { NavLink } from 'react-router'
import { Navbar, Nav, Container } from 'react-bootstrap'
import SearchForm from './SearchForm.jsx'

// Barra in alto che sostituisce la sidebar sugli schermi piccoli, d-lg-none visibile sotto i 992px, nascosta da lg in su
function MobileNavbar() {
    return (
        <Navbar className="mobile-navbar d-lg-none" data-bs-theme="dark">
            <Container fluid className="mobile-navbar-inner">
                {/* Nav.Link prende lo stile di Bootstrap,
            NavLink porta la navigazione e la classe "active" */}
                <Nav className="flex-row gap-3">
                    <Nav.Link as={NavLink} to="/" end>
                        Home
                    </Nav.Link>
                    <Nav.Link as={NavLink} to="/preferiti">
                        Preferiti
                    </Nav.Link>
                </Nav>

                <SearchForm className="mobile-navbar-search" />
            </Container>
        </Navbar>
    )
}

export default MobileNavbar