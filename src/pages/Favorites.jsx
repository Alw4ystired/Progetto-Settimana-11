import { useSelector } from 'react-redux'
import SongGrid from '../components/SongGrid.jsx'
import { selectLikedItems } from '../store/likedSlice.js'

// Conteggio, durata totale, "Riproduci tutti", "Svuota" e il messaggio
// completo per la lista vuota arrivano nelle tappe 2 e 3
function Favorites() {
  const songs = useSelector(selectLikedItems)

  return (
    <div className="page">
      <h1 className="page-title">I tuoi preferiti</h1>

      {songs.length === 0 ? (
        <p className="page-text">Nessun brano tra i preferiti.</p>
      ) : (
        <SongGrid songs={songs} />
      )}
    </div>
  )
}

export default Favorites
