import { Row, Col } from 'react-bootstrap'
import SongCard from './SongCard.jsx'
import { playQueue } from '../store/playerSlice.js'
import { useDispatch } from 'react-redux'

// Lista di card. La coda del player è proprio songs: la lista da cui parte il brano.
// layout "grid": 2 colonne su schermi piccoli, 3 su medi, 4 su grandi.
// layout "row": una sola riga che scorre in orizzontale (Ascoltati di recente).
// "key" usa l'id del brano: è unico e non cambia se la lista viene riordinata.
function SongGrid({ songs }) {
  const dispatch = useDispatch()

  const playFrom = (index) => dispatch(playQueue({ songs, index }))

  return (
    <Row xs={2} md={3} xl={4} className="g-3 g-lg-4">
      {songs.map((song, index) => (
        <Col key={song.id}>
          <SongCard song={song} onPlay={() => playFrom(index)} />
        </Col>
      ))}
    </Row>
  )
}

export default SongGrid
