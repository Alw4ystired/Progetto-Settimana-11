import { useParams } from 'react-router'
import { Alert } from 'react-bootstrap'
import SongGrid from '../components/SongGrid.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import { useGetArtistTracksQuery } from '../store/deezerApi.js'

function Artist() {
  // ":nome" della rotta /artista/:nome
  const { nome } = useParams()

  // L'hook generato da RTK Query: fa la chiamata, la mette in cache
  // e restituisce lo stato della richiesta. Se si riapre lo stesso artista
  // poco dopo, i dati arrivano dalla cache senza nuova chiamata.
  const { data: tracks = [], isLoading, isError, error } = useGetArtistTracksQuery(nome)

  // La foto dell'artista la prende dal primo brano (se ce n'è almeno uno)
  const picture = tracks[0]?.artist.picture_medium

  return (
    <div className="page">
      <header className="artist-header">
        {picture && <img src={picture} alt="" className="artist-picture" />}
        <div>
          <p className="artist-label">Artista</p>
          <h1 className="page-title">{nome}</h1>
        </div>
      </header>

      {isLoading && <LoadingSpinner />}
      {isError && (
        <Alert variant="danger">
          Impossibile caricare i brani dell'artista{error?.status ? ` (errore ${error.status})` : ''}.
        </Alert>
      )}
      {!isLoading && !isError && tracks.length === 0 && (
        <p className="page-text">Nessun brano trovato per questo artista.</p>
      )}
      {tracks.length > 0 && <SongGrid songs={tracks} />}
    </div>
  )
}

export default Artist