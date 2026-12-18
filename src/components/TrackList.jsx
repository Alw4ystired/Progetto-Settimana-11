import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { FaPlay, FaPause, FaRegTrashAlt } from 'react-icons/fa'
import HeartButton from './HeartButton.jsx'
import AddToPlaylist from './AddToPlaylist.jsx'
import { playQueue, togglePlay, selectCurrentSong, selectPlayer } from '../store/playerSlice.js'
import { formatTime } from '../utils/formatTime.js'

// Lista di brani (una riga per brano), usata dalla pagina album
// La coda del player è proprio "songs": la lista da cui parte il brano
// "onRemove" è facoltativo: se c'è, ogni riga ha il pulsante per togliere il brano (pagina playlist)
function TrackList({ songs, onRemove }) {
  const dispatch = useDispatch()
  const currentSong = useSelector(selectCurrentSong)
  const { isPlaying } = useSelector(selectPlayer)

  return (
    <ol className="track-list">
      {/* Intestazione: solo grafica, per i lettori di schermo la lista è già chiara */}
      <li className="track-row track-head" aria-hidden="true">
        <span className="track-position">#</span>
        <span>Titolo</span>
        <span />
        <span className="track-duration">Durata</span>
      </li>

      {songs.map((song, index) => {
        const isCurrent = currentSong?.id === song.id
        const isCurrentPlaying = isCurrent && isPlaying

        // Sul brano già in riproduzione il pulsante fa pausa/riprendi,
        // su un altro brano fa partire la coda da quel brano
        const handlePlay = () => {
          if (isCurrent) {
            dispatch(togglePlay())
          } else {
            dispatch(playQueue({ songs, index }))
          }
        }

        return (
          <li key={song.id} className={`track-row ${isCurrent ? 'is-current' : ''}`}>
            {/* Il pulsante play sta sopra il numero: compare al passaggio del mouse */}
            <div className="track-position">
              <button
                type="button"
                className={`track-play ${isCurrentPlaying ? 'is-visible' : ''}`}
                onClick={handlePlay}
                aria-label={isCurrentPlaying ? `Metti in pausa ${song.title}` : `Riproduci ${song.title}`}
              >
                {isCurrentPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
              </button>
              <span className="track-number">{index + 1}</span>
            </div>

            <div className="track-info">
              <p className="track-title" title={song.title}>
                {song.title}
              </p>
              <Link
                to={`/artista/${encodeURIComponent(song.artist.name)}`}
                className="track-artist"
                title={song.artist.name}
              >
                {song.artist.name}
              </Link>
            </div>

            {/* cuore, "+" e (nelle playlist) cestino in un contenitore */}
            <div className="track-actions">
              <HeartButton song={song} />
              <AddToPlaylist song={song} />
              {onRemove && (
                <button
                  type="button"
                  className="heart-button"
                  onClick={() => onRemove(song)}
                  aria-label={`Togli ${song.title} dalla playlist`}
                >
                  <FaRegTrashAlt aria-hidden="true" />
                </button>
              )}
            </div>

            <span className="track-duration">{formatTime(song.duration)}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default TrackList