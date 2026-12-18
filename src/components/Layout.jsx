import { Outlet } from 'react-router'
import Sidebar from './Sidebar.jsx'
import MobileNavbar from './MobileNavbar.jsx'

function Layout() {
  return (
    <div className="app">
      {/* Solo uno dei due è visibile alla volta: lo decidono le classi d-lg-* */}
      <Sidebar />
      <MobileNavbar />

      <main className="app-main">
        <Outlet />
      </main>

      {/* Il player vero devo ancora farlo, per ora la barra scalda il posto */}
      <footer className="app-player">
        <span className="app-player-empty">Nessun brano in riproduzione</span>
      </footer>
    </div>
  )
}

export default Layout