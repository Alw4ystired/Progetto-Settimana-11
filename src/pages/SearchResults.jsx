import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Alert } from 'react-bootstrap'
import SongGrid from '../components/SongGrid.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { searchSongs, selectSearch } from '../store/songsSlice.js'

function SearchResults() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()

  const { items, status, error } = useSelector(selectSearch)

  useEffect(() => {
    if (!query) return

    // dispatch di un thunk restituisce una Promise con il metodo abort()
    const promise = dispatch(searchSongs(query))

    // Il cleanup parte quando "query" cambia o la pagina si smonta e annulla la ricerca precedente, che così non sovrascrive quella nuova
      return () => promise.abort()
  }, [dispatch, query])

  if (!query) {
    return (
      <div className="page">
        <h1 className="page-title">Cerca un brano</h1>
        <p className="page-text">Scrivi almeno 3 caratteri nella ricerca e premi GO.</p>
      </div>
    )
  }

  return (
    <div className="page">
      <h1 className="page-title">Risultati per “{query}”</h1>

      {status === 'loading' && <LoadingSpinner />}
      {status === 'failed' && <Alert variant="danger">Ricerca non riuscita: {error}</Alert>}
      {status === 'succeeded' && <SongGrid songs={items} />}
    </div>
  )
}

export default SearchResults
