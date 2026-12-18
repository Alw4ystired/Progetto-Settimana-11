import { Row, Col } from 'react-bootstrap'
import SongCard from './SongCard.jsx'

// Griglia di card: 2 colonne su schermi piccoli, 3 su medi, 4 su grandi.
// "key" usa l'id del brano: è unico e non cambia se la lista viene riordinata.
function SongGrid({ songs }) {
  return (
    <Row xs={2} md={3} xl={4} className="g-3 g-lg-4">
      {songs.map((song) => (
        <Col key={song.id}>
          <SongCard song={song} />
        </Col>
      ))}
    </Row>
  )
}

export default SongGrid
