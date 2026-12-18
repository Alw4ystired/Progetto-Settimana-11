import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Carousel, Row, Col } from 'react-bootstrap'
import SongCard from './SongCard.jsx'
import { playQueue } from '../store/playerSlice.js'

// Entrano nella slide tutte le card che stanno nella griglia di SongGrid (xs=2, md=3, xl=4) e gli stessi
// punti di rottura di Bootstrap (768px e 1200px): così le card hanno la stessa dimensione
const getColumns = () => {
  if (window.innerWidth >= 1200) return 4
  if (window.innerWidth >= 768) return 3
  return 2
}

// Carosello di card, usato da tutte le sezioni della Home
function SongCarousel({ songs }) {
  const dispatch = useDispatch()
  const [columns, setColumns] = useState(getColumns)

  // Se si ridimensiona la finestra cambia il numero di card per slide
  useEffect(() => {
    const handleResize = () => setColumns(getColumns())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Divide la lista in gruppi: [[1,2,3], [4,5,6], [7]]
  const slides = []
  for (let start = 0; start < songs.length; start += columns) {
    slides.push(songs.slice(start, start + columns))
  }

  // La coda è tutta la lista della sezione, non solo la slide in cui si trova la card
  const playFrom = (index) => dispatch(playQueue({ songs, index }))

  return (
    <Carousel
      // key={columns}: se cambiano le colonne il carosello riparte dalla prima slide
      key={columns}
      className="song-carousel"
      interval={null} // niente scorrimento automatico
      indicators={false} // niente puntini, si usano le frecce
      controls={slides.length > 1} // con una slide sola le frecce non servono
      wrap={false} // non ricomincia da capo: la freccia sparisce alla prima e all'ultima slide
      prevLabel="Brani precedenti"
      nextLabel="Brani successivi"
    >
      {slides.map((slide, slideIndex) => (
        <Carousel.Item key={slideIndex}>
          {/* Stessa griglia delle altre pagine: le card hanno la stessa dimensione */}
          <Row xs={2} md={3} xl={4} className="g-3 g-lg-4">
            {slide.map((song, indexInSlide) => (
              <Col key={song.id}>
                <SongCard song={song} onPlay={() => playFrom(slideIndex * columns + indexInSlide)} />
              </Col>
            ))}
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}

export default SongCarousel
