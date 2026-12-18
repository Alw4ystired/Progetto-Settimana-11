import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  // Brani interi (non solo l'id), così la pagina Preferiti li mostra
  // senza dover rifare chiamate all'API
  items: [],
}

const likedSlice = createSlice({
  name: 'liked',
  initialState,
  reducers: {
    // Un solo pulsante, due effetti: se il brano c'è lo toglie, se non c'è lo aggiunge.
    // Redux Toolkit usa Immer: "push" sembra modificare lo stato, ma in realtà
    // Immer crea un nuovo oggetto immutabile al posto nostro.
    toggleLike: (state, action) => {
      const song = action.payload
      const isAlreadyLiked = state.items.some((item) => item.id === song.id)

      if (isAlreadyLiked) {
        state.items = state.items.filter((item) => item.id !== song.id)
      } else {
        state.items.push(song)
      }
    },
    // Pulsante "Svuota" della pagina Preferiti
    clearLiked: (state) => {
      state.items = []
    },
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions

export const selectLikedItems = (state) => state.liked.items
// Riceve un id e restituisce un selettore: useSelector(selectIsLiked(song.id))
export const selectIsLiked = (id) => (state) => state.liked.items.some((item) => item.id === id)

// Valori derivati: si calcolano dai preferiti, non si salvano nello store
export const selectLikedCount = (state) => state.liked.items.length
export const selectLikedTotalDuration = (state) =>
  state.liked.items.reduce((total, song) => total + song.duration, 0)

export default likedSlice.reducer
