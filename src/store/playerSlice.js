import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  queue: [], // la lista da cui è partito il brano (brani interi)
  index: -1, // posizione del brano corrente nella coda; -1 = nessun brano
  isPlaying: false,
  repeat: false, // ripete il brano corrente
  shuffle: false, // riproduzione casuale, il pulsante c'è già, l'effetto lo scriverò negli extra
  volume: 0.7, // volume di partenza
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    // L'unica action che fa partire un brano: clic su una card, "Riproduci tutti",
    // Precedente, Successivo e fine brano passano tutti da qui.
    // Anche recentSlice la ascolta (extraReducers): una action, due slice aggiornati.
    playQueue: (state, action) => {
      const { songs, index } = action.payload
      state.queue = songs
      state.index = index
      state.isPlaying = true
    },
    togglePlay: (state) => {
      if (state.index === -1) return // niente da riprodurre
      state.isPlaying = !state.isPlaying
    },
    // Usata dal Player quando il browser blocca l'audio o la coda finisce
    setPlaying: (state, action) => {
      state.isPlaying = action.payload
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat
    },
    setVolume: (state, action) => {
      // Math.min/Math.max tengono il valore tra 0 e 1
      state.volume = Math.min(1, Math.max(0, action.payload))
    },
  },
})

export const { playQueue, togglePlay, setPlaying, toggleRepeat, setVolume } = playerSlice.actions

export const selectPlayer = (state) => state.player
// queue[-1] è undefined: con "?? null" senza brano il risultato è sempre null
export const selectCurrentSong = (state) => state.player.queue[state.player.index] ?? null

export default playerSlice.reducer