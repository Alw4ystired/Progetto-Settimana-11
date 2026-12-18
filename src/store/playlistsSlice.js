import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  // Ogni playlist: { id, name, songs: [brani interi] }
  // I brani sono interi (come nei preferiti), così la pagina della playlist non rifà chiamate all'API
  items: [],
}

const playlistsSlice = createSlice({
  name: 'playlists',
  initialState,
  reducers: {
    // "prepare" genera l'id PRIMA del reducer: il reducer deve restare una funzione pura,
    // quindi niente nanoid() (valore casuale) al suo interno
    createPlaylist: {
      reducer: (state, action) => {
        state.items.push(action.payload)
      },
      prepare: (name) => ({ payload: { id: nanoid(), name: name.trim(), songs: [] } }),
    },
    renamePlaylist: (state, action) => {
      const { id, name } = action.payload
      const playlist = state.items.find((item) => item.id === id)
      if (playlist) playlist.name = name.trim()
    },
    deletePlaylist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    // Come toggleLike: se il brano è nella playlist lo toglie, se non c'è lo aggiunge
    toggleSongInPlaylist: (state, action) => {
      const { playlistId, song } = action.payload
      const playlist = state.items.find((item) => item.id === playlistId)
      if (!playlist) return

      const isAlreadyIn = playlist.songs.some((item) => item.id === song.id)
      if (isAlreadyIn) {
        playlist.songs = playlist.songs.filter((item) => item.id !== song.id)
      } else {
        playlist.songs.push(song)
      }
    },
  },
})

export const { createPlaylist, renamePlaylist, deletePlaylist, toggleSongInPlaylist } = playlistsSlice.actions

export const selectPlaylists = (state) => state.playlists.items
// Riceve un id e restituisce un selettore, come selectIsLiked: useSelector(selectPlaylistById(id))
export const selectPlaylistById = (id) => (state) => state.playlists.items.find((item) => item.id === id) ?? null

export default playlistsSlice.reducer
