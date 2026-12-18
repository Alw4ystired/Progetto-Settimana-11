import { configureStore } from '@reduxjs/toolkit'
import songsReducer from './songsSlice.js'
import likedReducer from './likedSlice.js'
import recentReducer from './recentSlice.js'
import playerReducer from './playerSlice.js'
import { loadState, saveState } from './persistence.js'
import { deezerApi } from './deezerApi.js'


export const store = configureStore({
  reducer: {
    songs: songsReducer,
    liked: likedReducer,
    recent: recentReducer,
    player: playerReducer,
    // La cache di RTK Query: la chiave è quella scritta in reducerPath
    [deezerApi.reducerPath]: deezerApi.reducer,
  },
  preloadedState: loadState(),
  // Il middleware di RTK Query gestisce le chiamate, la cache e la sua scadenza
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(deezerApi.middleware),
})

// subscribe chiama la funzione dopo OGNI action, anche quelle della ricerca.
// Grazie all'immutabilità basta confrontare i riferimenti: se liked e recent
// sono gli stessi oggetti di prima, non sono cambiati e non serve riscrivere.
let lastLiked
let lastRecent

store.subscribe(() => {
  const state = store.getState()
  if (state.liked === lastLiked && state.recent === lastRecent) return

  lastLiked = state.liked
  lastRecent = state.recent
  saveState(state)
})
