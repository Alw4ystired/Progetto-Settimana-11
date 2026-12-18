import { Link, useNavigate, useParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Button } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import TrackList from '../components/TrackList.jsx'
import {
  selectPlaylistById,
  renamePlaylist,
  deletePlaylist,
  toggleSongInPlaylist,
} from '../store/playlistsSlice.js'
import { playQueue } from '../store/playerSlice.js'
import { formatTime } from '../utils/formatTime.js'

// Pagina di una playlist (rotta /playlist/:id)
function Playlist() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  // ":id" della rotta /playlist/:id
  const { id } = useParams()
  const playlist = useSelector(selectPlaylistById(id))

  // Indirizzo sbagliato o playlist già eliminata
  if (!playlist) {
    return (
      <div className="page">
        <Alert variant="warning">Playlist non trovata.</Alert>
        <Link to="/playlist" className="text-link">
          Torna alle tue playlist
        </Link>
      </div>
    )
  }

  const { name, songs } = playlist
  const totalDuration = songs.reduce((total, song) => total + song.duration, 0)

  // Come in "Svuota" dei preferiti: prompt e confirm del browser, niente finestre da costruire
  const handleRename = () => {
    const newName = window.prompt('Nuovo nome della playlist', name)
    if (newName && newName.trim()) {
      dispatch(renamePlaylist({ id, name: newName }))
    }
  }

  const handleDelete = () => {
    if (window.confirm(`Vuoi eliminare la playlist "${name}"?`)) {
      dispatch(deletePlaylist(id))
      navigate('/playlist')
    }
  }

  // Dentro la playlist il pulsante "togli" riusa la stessa action del menu "+"
  const handleRemove = (song) => dispatch(toggleSongInPlaylist({ playlistId: id, song }))

  return (
    <div className="page">
      <p className="artist-label">Playlist</p>
      <h1 className="page-title">{name}</h1>
      <p className="page-summary">
        {songs.length} {songs.length === 1 ? 'brano' : 'brani'}
        {songs.length > 0 && ` · ${formatTime(totalDuration)}`}
      </p>

      <div className="page-actions">
        <Button
          variant="success"
          className="btn-pill"
          disabled={songs.length === 0}
          onClick={() => dispatch(playQueue({ songs, index: 0 }))}
        >
          <FaPlay aria-hidden="true" /> Riproduci
        </Button>
        <Button variant="outline-light" className="btn-pill" onClick={handleRename}>
          Rinomina
        </Button>
        <Button variant="outline-light" className="btn-pill" onClick={handleDelete}>
          Elimina
        </Button>
      </div>

      {songs.length === 0 ? (
        <p className="page-text">
          La playlist è vuota: apri un brano e usa il pulsante &quot;+&quot; accanto al cuore per aggiungerlo.
        </p>
      ) : (
        <TrackList songs={songs} onRemove={handleRemove} />
      )}
    </div>
  )
}

export default Playlist
