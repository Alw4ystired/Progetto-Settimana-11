import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import SongGrid from '../components/SongGrid.jsx'
import {
  clearLiked,
  selectLikedItems,
  selectLikedCount,
  selectLikedTotalDuration,
} from '../store/likedSlice.js'
import { formatTime } from '../utils/formatTime.js'
import { playQueue } from '../store/playerSlice.js'

// "Riproduci tutti" arriva nella tappa 3, insieme al player
function Favorites() {
  const dispatch = useDispatch()
  const songs = useSelector(selectLikedItems)
  const count = useSelector(selectLikedCount)
  const totalDuration = useSelector(selectLikedTotalDuration)

  // Chiede conferma prima di cancellare tutto: un clic sbagliato costerebbe caro
  const handleClear = () => {
    if (window.confirm('Vuoi togliere tutti i brani dai preferiti?')) {
      dispatch(clearLiked())
    }
  }

  if (count === 0) {
    return (
      <div className="page">
        <h1 className="page-title">I tuoi preferiti</h1>
        <p className="page-text">
          Nessun brano tra i preferiti: tocca il cuore sotto un brano per salvarlo.{' '}
          <Link to="/" className="text-link">
            Torna alla home
          </Link>
        </p>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">I tuoi preferiti</h1>

      <p className="page-summary">
        {count} {count === 1 ? 'brano' : 'brani'} · {formatTime(totalDuration)}
      </p>

      <div className="page-actions">
        <Button
          variant="success"
          className="btn-pill"
          onClick={() => dispatch(playQueue({ songs, index: 0 }))}
        >
          <FaPlay aria-hidden="true" /> Riproduci tutti
        </Button>
        <Button variant="outline-light" className="btn-pill" onClick={handleClear}>
          Svuota
        </Button>
      </div>

      <SongGrid songs={songs} />
    </div>
  )
}

export default Favorites
