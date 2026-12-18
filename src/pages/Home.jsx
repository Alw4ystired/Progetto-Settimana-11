import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Alert } from 'react-bootstrap'
import SongCarousel from '../components/SongCarousel.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { HOME_SECTIONS, fetchSection, selectSection } from '../store/songsSlice.js'
import { selectRecentItems } from '../store/recentSlice.js'

// Una sezione della Home: legge dallo store solo la propria parte
function HomeSection({ section }) {
  const { items, status, error } = useSelector(selectSection(section.key))

  return (
    <section className="home-section" aria-labelledby={`section-${section.key}`}>
      <h2 id={`section-${section.key}`} className="section-title">
        {section.title}
      </h2>

      {status === 'loading' && <LoadingSpinner />}
      {status === 'failed' && <Alert variant="danger">Impossibile caricare i brani: {error}</Alert>}
      {status === 'succeeded' && <SongCarousel songs={items} />}
    </section>
  )
}

function Home() {
  const dispatch = useDispatch()
  const recentSongs = useSelector(selectRecentItems)

  // All'apertura chiede tutte le sezioni, la "condition" del thunk salta quelle già caricate, quindi tornando qui non si rifanno le chiamate
  useEffect(() => {
    HOME_SECTIONS.forEach((section) => dispatch(fetchSection(section)))
  }, [dispatch])

  return (
    <div className="page">
      {/* La riga compare solo dopo aver ascoltato almeno un brano */}
      {recentSongs.length > 0 && (
        <section className="home-section" aria-labelledby="section-recent">
          <h2 id="section-recent" className="section-title">
            Ascoltati di recente
          </h2>
          <SongCarousel songs={recentSongs} />
        </section>
      )}

      {HOME_SECTIONS.map((section) => (
        <HomeSection key={section.key} section={section} />
      ))}
    </div>
  )
}

export default Home