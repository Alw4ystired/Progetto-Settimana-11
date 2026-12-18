// le tre voci del localStorage (le prime due richieste dalla consegna)
const LIKED_KEY = 'liked'
const RECENT_KEY = 'recent'
const PLAYLISTS_KEY = 'playlists'

// Legge una voce e restituisce sempre un array (anche se la voce non c'è o contiene qualcosa che non è una lista)
const readList = (key) => {
  const json = localStorage.getItem(key)
  if (json === null) return []
  const parsed = JSON.parse(json) // se il JSON è rotto lancia un errore: lo prende il catch sotto
  return Array.isArray(parsed) ? parsed : []
}

// Chiamata una volta sola, quando si crea lo store: il risultato diventa il preloadedState
// contiene liked, recent e playlists; le altre parti dello store partono dal loro initialState
export const loadState = () => {
  try {
    return {
      liked: { items: readList(LIKED_KEY) },
      recent: { items: readList(RECENT_KEY) },
      playlists: { items: readList(PLAYLISTS_KEY) },
    }
  } catch (error) {
    // JSON rovinato o localStorage non disponibile: si parte da zero invece di bloccare l'app
    console.warn('Impossibile leggere i dati salvati', error)
    return undefined
  }
}

// Chiamata da store.subscribe: riscrive le parti da conservare
export const saveState = (state) => {
  try {
    localStorage.setItem(LIKED_KEY, JSON.stringify(state.liked.items))
    localStorage.setItem(RECENT_KEY, JSON.stringify(state.recent.items))
    localStorage.setItem(PLAYLISTS_KEY, JSON.stringify(state.playlists.items))
  } catch (error) {
    // Per esempio localStorage pieno o bloccato dal browser
    console.warn('Impossibile salvare i dati', error)
  }
}