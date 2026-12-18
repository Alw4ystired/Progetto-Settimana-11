import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  queue: [], // la lista da cui è partito il brano (brani interi)
  index: -1, // posizione del brano corrente nella coda; -1 = nessun brano
  isPlaying: false,
  // da true/false a 3 modalità: 'off' (niente), 'all' (a fine coda riparte dal primo), 'one' (ripete il brano)
  repeat: 'off',
  shuffle: false, // riproduzione casuale, "successivo" sceglie un brano a caso
  volume: 0.7, // volume di partenza
}

// le modalità di "ripeti", nell'ordine in cui le attraversa il pulsante
const REPEAT_MODES = ['off', 'all', 'one']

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
    // ogni clic passa alla modalità dopo: off, all, one, poi di nuovo off
    toggleRepeat: (state) => {
      const next = (REPEAT_MODES.indexOf(state.repeat) + 1) % REPEAT_MODES.length
      state.repeat = REPEAT_MODES[next]
    },
    // Attiva/disattiva la riproduzione casuale
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle
    },

    setVolume: (state, action) => {
      // Math.min/Math.max tengono il valore tra 0 e 1
      state.volume = Math.min(1, Math.max(0, action.payload))
    },
  },
})

export const { playQueue, togglePlay, setPlaying, toggleRepeat, toggleShuffle, setVolume } = playerSlice.actions

export const selectPlayer = (state) => state.player
// queue[-1] è undefined: con "?? null" senza brano il risultato è sempre null
export const selectCurrentSong = (state) => state.player.queue[state.player.index] ?? null

export default playerSlice.reducer