import HeartButton from './HeartButton.jsx'

// Una card per brano. Artista e album per ora sono testo

function SongCard({ song }) {
  return (
    <article className="song-card">
      <img
        src={song.album.cover_medium}
        alt={`Copertina di ${song.album.title}`}
        className="song-card-cover"
        loading="lazy"
      />

      <div className="song-card-body">
        <div className="song-card-info">
          <h3 className="song-card-title" title={song.title}>
            {song.title}
          </h3>
          <p className="song-card-text" title={song.artist.name}>
            {song.artist.name}
          </p>
          <p className="song-card-text song-card-album" title={song.album.title}>
            {song.album.title}
          </p>
        </div>

        <HeartButton song={song} />
      </div>
    </article>
  )
}

export default SongCard
