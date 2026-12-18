import { Outlet } from 'react-router'
import Sidebar from './Sidebar.jsx'
import MobileNavbar from './MobileNavbar.jsx'
import Player from './Player.jsx'

function Layout() {
  return (
    <div className="app">
      {/* Solo uno dei due è visibile alla volta: lo decidono le classi d-lg-* */}
      <Sidebar />
      <MobileNavbar />

      <main className="app-main">
        <Outlet />
      </main>

      <Player />
    </div>
  )
}

export default Layout