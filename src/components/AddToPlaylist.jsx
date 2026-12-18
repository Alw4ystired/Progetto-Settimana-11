import { useState } from 'react'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { OverlayTrigger, Popover } from 'react-bootstrap'
import { MdPlaylistAdd, MdCheck } from 'react-icons/md'
import { selectPlaylists, toggleSongInPlaylist } from '../store/playlistsSlice.js'

// Pulsante "+" accanto al cuore: apre un piccolo menu con le playlist, un clic aggiunge o toglie il brano
function AddToPlaylist({ song }) {
  const dispatch = useDispatch()
  const playlists = useSelector(selectPlaylists)
  // Controllato a mano, così il link "Creane una" può chiudere il menu
  const [show, setShow] = useState(false)

  // OverlayTrigger disegna il menu fuori dalla pagina (nel body): così non lo taglia
  // l'overflow nascosto dei caroselli e delle card
  const popover = (
    <Popover className="playlist-popover">
      <Popover.Header as="h3">Aggiungi a una playlist</Popover.Header>
      <Popover.Body>
        {playlists.length === 0 ? (
          <p className="playlist-popover-empty">
            Non hai ancora nessuna playlist.{' '}
            <Link to="/playlist" className="text-link" onClick={() => setShow(false)}>
              Creane una
            </Link>
          </p>
        ) : (
          <ul className="playlist-choices">
            {playlists.map((playlist) => {
              const isIn = playlist.songs.some((item) => item.id === song.id)
              return (
                <li key={playlist.id}>
                  <button
                    type="button"
                    className={`playlist-choice ${isIn ? 'is-in' : ''}`}
                    onClick={() => dispatch(toggleSongInPlaylist({ playlistId: playlist.id, song }))}
                    aria-pressed={isIn}
                  >
                    <span className="playlist-choice-name">{playlist.name}</span>
                    {isIn && <MdCheck aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </Popover.Body>
    </Popover>
  )

  return (
    <OverlayTrigger
      trigger="click"
      placement="bottom-end"
      rootClose
      show={show}
      onToggle={setShow}
      overlay={popover}
    >
      <button
        type="button"
        className="heart-button playlist-add-button"
        aria-label={`Aggiungi ${song.title} a una playlist`}
        aria-haspopup="dialog"
        aria-expanded={show}
      >
        <MdPlaylistAdd aria-hidden="true" />
      </button>
    </OverlayTrigger>
  )
}

export default AddToPlaylist
