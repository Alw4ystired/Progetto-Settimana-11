import { configureStore } from '@reduxjs/toolkit'
import songsReducer from './songsSlice.js'
import likedReducer from './likedSlice.js'

// configureStore unisce i reducer, aggiunge il middleware dei thunk e attiva Redux DevTools nel browser
export const store = configureStore({
  reducer: {
    songs: songsReducer,
    liked: likedReducer,
  },
})
