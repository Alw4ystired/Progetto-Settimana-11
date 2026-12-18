import { Link, useParams } from 'react-router'
import { useDispatch } from 'react-redux'
import { Alert, Button } from 'react-bootstrap'
import { FaPlay } from 'react-icons/fa'
import TrackList from '../components/TrackList.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { useGetAlbumQuery } from '../store/deezerApi.js'
import { playQueue } from '../store/playerSlice.js'
import { formatTime } from '../utils/formatTime.js'

// Pagina di un album (rotta /album/:id)
function Album() {
  const dispatch = useDispatch()
  // ":id" della rotta /album/:id
  const { id } = useParams()
  const { data: album, isLoading, isError } = useGetAlbumQuery(id)

  if (isLoading) {
    return (
      <div className="page">
        <LoadingSpinner />
      </div>
    )
  }

  // Errore di rete, oppure l'API ha risposto "album inesistente" (album === null)
  if (isError || !album) {
    return (
      <div className="page">
        <Alert variant="danger">Impossibile caricare l'album.</Alert>
      </div>
    )
  }

  // 2009-10-12 diventa "12 ottobre 2009"
  const releaseDate = album.releaseDate
    ? new Date(album.releaseDate).toLocaleDateString('it-IT', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null

  return (
    <div className="page">
      <header className="album-header">
        <img src={album.cover} alt={`Copertina di ${album.title}`} className="album-cover" />
        <div>
          <p className="artist-label">Album</p>
          <h1 className="page-title">{album.title}</h1>
          {/* Artista - data - N brani - durata */}
          <p className="album-meta">
            <Link to={`/artista/${encodeURIComponent(album.artistName)}`} className="album-meta-artist">
              {album.artistName}
            </Link>
            {releaseDate && ` - ${releaseDate}`}
            {` · ${album.tracks.length} ${album.tracks.length === 1 ? 'brano' : 'brani'}`}
            {` · ${formatTime(album.duration)}`}
          </p>
        </div>
      </header>

      <div className="page-actions">
        {/* Tutto l'album diventa la coda, dal primo brano */}
        <Button
          variant="success"
          className="btn-pill"
          onClick={() => dispatch(playQueue({ songs: album.tracks, index: 0 }))}
        >
          <FaPlay aria-hidden="true" /> Riproduci l'album
        </Button>
      </div>

      <TrackList songs={album.tracks} />
    </div>
  )
}

export default Album
