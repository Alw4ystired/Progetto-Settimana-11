import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SearchResults from './pages/SearchResults.jsx'
import Favorites from './pages/Favorites.jsx'
import NotFound from './pages/NotFound.jsx'
import Artist from './pages/Artist.jsx'
import Album from './pages/Album.jsx'
import Playlists from './pages/Playlists.jsx'
import Playlist from './pages/Playlist.jsx'

function App() {
  return (
    <Routes>
      {/* Rotta "contenitore" senza path: Layout resta sempre montato
          e mostra la pagina della rotta figlia al posto di <Outlet /> */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/preferiti" element={<Favorites />} />
        {/* ":nome" è un parametro: la pagina lo legge con useParams */}
        <Route path="/artista/:nome" element={<Artist />} />
        {/* Pagina album */}
        <Route path="/album/:id" element={<Album />} />
        {/* elenco delle playlist e pagina di una playlist */}
        <Route path="/playlist" element={<Playlists />} />
        <Route path="/playlist/:id" element={<Playlist />} />
        {/* "*" corrisponde a tutto ciò che non è nelle rotte sopra.
            Sta dentro il Layout, così sidebar e player restano visibili */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
