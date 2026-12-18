import { useState } from 'react'
import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Form, InputGroup, Button, Row, Col } from 'react-bootstrap'
import { MdLibraryMusic, MdPlaylistAdd } from 'react-icons/md'
import { createPlaylist, selectPlaylists } from '../store/playlistsSlice.js'
import { formatTime } from '../utils/formatTime.js'

const MAX_NAME_LENGTH = 40

// Elenco delle playlist (rotta /playlist) con il modulo per crearne una nuova
function Playlists() {
  const dispatch = useDispatch()
  const playlists = useSelector(selectPlaylists)

  // Input controllato, come nella ricerca
  const [name, setName] = useState('')
  const trimmedName = name.trim()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!trimmedName) return
    dispatch(createPlaylist(trimmedName))
    setName('')
  }

  return (
    <div className="page">
      <h1 className="page-title">Le tue playlist</h1>

      <Form onSubmit={handleSubmit} className="playlist-form">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Nome della nuova playlist"
            aria-label="Nome della nuova playlist"
            maxLength={MAX_NAME_LENGTH}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Button type="submit" variant="success" disabled={!trimmedName}>
            Crea
          </Button>
        </InputGroup>
      </Form>

      {playlists.length === 0 ? (
        <p className="page-text">
          Nessuna playlist: scrivi un nome qui sopra e creane una, poi aggiungi i brani con il pulsante{' '}
          <MdPlaylistAdd aria-hidden="true" /> accanto al cuore.
        </p>
      ) : (
        <Row xs={2} md={3} xl={4} className="g-3 g-lg-4">
          {playlists.map((playlist) => {
            // La copertina della playlist è quella del primo brano
            const cover = playlist.songs[0]?.album.cover_medium
            const totalDuration = playlist.songs.reduce((total, song) => total + song.duration, 0)
            const count = playlist.songs.length

            return (
              <Col key={playlist.id}>
                <Link to={`/playlist/${playlist.id}`} className="playlist-card">
                  {cover ? (
                    <img src={cover} alt="" className="playlist-card-cover" loading="lazy" />
                  ) : (
                    <div className="playlist-card-cover playlist-card-placeholder">
                      <MdLibraryMusic aria-hidden="true" />
                    </div>
                  )}
                  <h2 className="playlist-card-name" title={playlist.name}>
                    {playlist.name}
                  </h2>
                  <p className="playlist-card-meta">
                    {count} {count === 1 ? 'brano' : 'brani'}
                    {count > 0 && ` · ${formatTime(totalDuration)}`}
                  </p>
                </Link>
              </Col>
            )
          })}
        </Row>
      )}
    </div>
  )
}

export default Playlists
