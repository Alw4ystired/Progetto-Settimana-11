// Le opzioni dei pulsanti di ordinamento: valore usato nel codice ed etichetta mostrata
export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Rilevanza' },
  { value: 'title', label: 'Titolo' },
  { value: 'duration', label: 'Durata' },
]

// Restituisce i brani ordinati senza toccare l'array originale.
// toSorted crea una copia: l'array che arriva dallo store resta com'è
export const sortSongs = (songs, sortBy) => {
  switch (sortBy) {
    case 'title':
      // localeCompare ordina come un dizionario; "base" ignora maiuscole e accenti
      return songs.toSorted((a, b) => a.title.localeCompare(b.title, 'it', { sensitivity: 'base' }))
    case 'duration':
      return songs.toSorted((a, b) => a.duration - b.duration)
    default:
      // Rilevanza: l'ordine in cui li restituisce l'API
      return songs
  }
}
