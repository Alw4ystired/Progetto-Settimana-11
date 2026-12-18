export const BASE_URL = 'https://striveschool-api.herokuapp.com/api/deezer/'

// Cerca i brani che corrispondono a "query".
// "signal" arriva da createAsyncThunk: se la ricerca viene annullata,
// fetch si interrompe e la Promise viene rifiutata.
export const searchTracks = async (query, signal) => {
  const response = await fetch(`${BASE_URL}search?q=${encodeURIComponent(query)}`, { signal })

  if (!response.ok) {
    throw new Error(`Errore ${response.status} durante la ricerca`)
  }

  const json = await response.json()

  // A volte l'API risponde 200 ma con un oggetto "error" dentro
  if (json.error) {
    throw new Error(json.error.message ?? "Errore dall'API")
  }

  return json.data ?? []
}
