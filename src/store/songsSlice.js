import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { searchTracks } from '../api/deezer.js'

// Le sezioni della Home: chiave (usata nello store), titolo mostrato e testo cercato
export const HOME_SECTIONS = [
  { key: 'rock', title: 'Rock Classics', query: 'queen' },
  { key: 'pop', title: 'Pop Culture', query: 'katy perry' },
  { key: 'hiphop', title: 'Hip Hop', query: 'eminem' },
]

// Quanti brani mostrare per ogni sezione della Home (una riga di card)
// 12 brani per sezione, il carosello li fa scorrere
const SECTION_SIZE = 12

// status: 'idle' (mai caricato) | 'loading' | 'succeeded' | 'failed'
const initialState = {
  sections: {
    rock: { items: [], status: 'idle', error: null },
    pop: { items: [], status: 'idle', error: null },
    hiphop: { items: [], status: 'idle', error: null },
  },
  search: { query: '', items: [], status: 'idle', error: null },
}

// Carica una sezione della Home.
// "condition" legge lo stato aggiornato prima di partire: se la sezione è già
// caricata o in caricamento non rifà la chiamata (tornando alla Home, o col doppio useEffect di StrictMode in sviluppo).
export const fetchSection = createAsyncThunk(
  'songs/fetchSection',
  async ({ query }, { signal }) => {
    const items = await searchTracks(query, signal)
    return items.slice(0, SECTION_SIZE)
  },
  {
    condition: ({ key }, { getState }) => {
      const { status } = getState().songs.sections[key]
      return status === 'idle' || status === 'failed'
    },
  },
)

// Ricerca dalla pagina dei risultati.
// Il componente tiene la Promise restituita da dispatch e chiama .abort(), quando la query cambia: "signal" interrompe la fetch vecchia.
export const searchSongs = createAsyncThunk('songs/searchSongs', async (query, { signal }) => {
  return await searchTracks(query, signal)
})

const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // action.meta.arg è l'argomento passato al thunk: qui { key, title, query }
      .addCase(fetchSection.pending, (state, action) => {
        const section = state.sections[action.meta.arg.key]
        section.status = 'loading'
        section.error = null
      })
      .addCase(fetchSection.fulfilled, (state, action) => {
        const section = state.sections[action.meta.arg.key]
        section.status = 'succeeded'
        section.items = action.payload
      })
      .addCase(fetchSection.rejected, (state, action) => {
        const section = state.sections[action.meta.arg.key]
        section.status = 'failed'
        section.error = action.error.message
      })

      .addCase(searchSongs.pending, (state, action) => {
        state.search.query = action.meta.arg
        state.search.items = []
        state.search.status = 'loading'
        state.search.error = null
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.search.status = 'succeeded'
        state.search.items = action.payload
      })
      .addCase(searchSongs.rejected, (state, action) => {
        // Una ricerca annullata non va in errore, sostituisce la vecchia ricerca comunque
        if (action.meta.aborted) return
        state.search.status = 'failed'
        state.search.error = action.error.message
      })
  },
})

// Selettori
export const selectSection = (key) => (state) => state.songs.sections[key]
export const selectSearch = (state) => state.songs.search

export default songsSlice.reducer
