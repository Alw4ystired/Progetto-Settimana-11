import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Alert, Button, ButtonGroup } from 'react-bootstrap'
import SongGrid from '../components/SongGrid.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { searchSongs, selectSearch } from '../store/songsSlice.js'
import { SORT_OPTIONS, sortSongs } from '../utils/sortSongs.js'

function SearchResults() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()

  const { items, status, error } = useSelector(selectSearch)

  // L'ordinamento riguarda solo questa pagina: stato locale, non serve Redux
  const [sortBy, setSortBy] = useState('relevance')

  useEffect(() => {
    if (!query) return

    // dispatch di un thunk restituisce una Promise con il metodo abort()
    const promise = dispatch(searchSongs(query))

    // Cleanup: parte quando "query" cambia (o la pagina si smonta)
    // e annulla la ricerca precedente, che così non sovrascrive quella nuova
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

  // Valore derivato: si ricalcola a ogni render dai risultati e dal criterio scelto
  const sortedItems = sortSongs(items, sortBy)
  const hasResults = status === 'succeeded' && items.length > 0

  return (
    <div className="page">
      <h1 className="page-title">Risultati per “{query}”</h1>

      {hasResults && (
        <ButtonGroup size="sm" className="sort-group" aria-label="Ordina i risultati">
          {SORT_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant="outline-secondary"
              active={sortBy === option.value}
              aria-pressed={sortBy === option.value}
              onClick={() => setSortBy(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </ButtonGroup>
      )}

      {status === 'loading' && <LoadingSpinner />}
      {status === 'failed' && <Alert variant="danger">Ricerca non riuscita: {error}</Alert>}
      {status === 'succeeded' && items.length === 0 && (
        <p className="page-text">Nessun brano trovato.</p>
      )}
      {hasResults && <SongGrid songs={sortedItems} />}
    </div>
  )
}

export default SearchResults
