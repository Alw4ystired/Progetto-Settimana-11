import HeartButton from './HeartButton.jsx'
import AddToPlaylist from './AddToPlaylist.jsx'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { FaPlay, FaPause } from 'react-icons/fa'
import { togglePlay, selectCurrentSong, selectPlayer } from '../store/playerSlice.js'

// Una card per brano. "onPlay" arriva da SongGrid e fa partire la coda della lista in cui si trova la card
function SongCard({ song, onPlay }) {
  const dispatch = useDispatch()
  const currentSong = useSelector(selectCurrentSong)
  const { isPlaying } = useSelector(selectPlayer)

  const isCurrent = currentSong?.id === song.id
  const isCurrentPlaying = isCurrent && isPlaying

  // Sul brano già in riproduzione il pulsante fa pausa/riprendi, su un altro brano fa partire la coda da quel brano
  const handlePlay = () => {
    if (isCurrent) {
      dispatch(togglePlay())
    } else {
      onPlay()
    }
  }

  return (
    <article className={`song-card ${isCurrent ? 'is-current' : ''}`}>
      <div className="song-card-cover-wrap">
        <img
          src={song.album.cover_medium}
          alt={`Copertina di ${song.album.title}`}
          className="song-card-cover"
          loading="lazy"
        />
        <button
          type="button"
          className={`song-card-play ${isCurrentPlaying ? 'is-visible' : ''}`}
          onClick={handlePlay}
          aria-label={isCurrentPlaying ? `Metti in pausa ${song.title}` : `Riproduci ${song.title}`}
        >
          {isCurrentPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
        </button>
      </div>

      <div className="song-card-body">
        <div className="song-card-info">
          <h3 className="song-card-title" title={song.title}>
            {song.title}
          </h3>
          {/* encodeURIComponent: nomi con spazi, "&" o "/" non rompono l'indirizzo */}
          <Link
            to={`/artista/${encodeURIComponent(song.artist.name)}`}
            className="song-card-text song-card-link"
            title={song.artist.name}
          >
            {song.artist.name}
          </Link>
          <Link
            to={`/album/${song.album.id}`}
            className="song-card-text song-card-album song-card-link"
            title={song.album.title}
          >
            {song.album.title}
          </Link>
        </div>

        {/* cuore e "+" stanno insieme in un contenitore */}
        <div className="song-card-actions">
          <HeartButton song={song} />
          <AddToPlaylist song={song} />
        </div>
      </div>
    </article>
  )
}

export default SongCard