import { configureStore } from '@reduxjs/toolkit'
import songsReducer from './songsSlice.js'
import likedReducer from './likedSlice.js'
import recentReducer from './recentSlice.js'
import { loadState, saveState } from './persistence.js'

// configureStore unisce i reducer, aggiunge il middleware dei thunk e attiva Redux DevTools nel browser.
// preloadedState: lo store parte dai dati salvati nel localStorage (preferiti e recenti).
export const store = configureStore({
  reducer: {
    songs: songsReducer,
    liked: likedReducer,
    recent: recentReducer,
  },
  preloadedState: loadState(),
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
