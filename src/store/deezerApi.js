import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../api/deezer.js'

// Confronta due nomi ignorando maiuscole e accenti: "beyonce" = "Beyoncé"
const isSameName = (a, b) => a.localeCompare(b, 'it', { sensitivity: 'base' }) === 0

// RTK Query: si descrivono gli endpoint e Redux Toolkit genera da solo
// reducer, middleware, cache e gli hook (useGetArtistTracksQuery).
export const deezerApi = createApi({
  reducerPath: 'deezerApi', // la chiave sotto cui vive la cache nello store
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getArtistTracks: builder.query({
      // La rotta usa il nome, non l'id: si cerca il nome...
      query: (name) => `search?q=${encodeURIComponent(name)}`,
      // ...e si tengono solo i brani di quell'artista, perché la ricerca
      // restituisce anche brani di altri artisti che contengono quelle parole.
      // Il terzo argomento è quello passato all'hook (il nome).
      transformResponse: (response, meta, name) =>
        (response.data ?? []).filter((track) => isSameName(track.artist.name, name)),
    }),
    // Un album con i suoi brani
    getAlbum: builder.query({
      query: (id) => `album/${id}`,
      transformResponse: (album) => {
        // A volte l'API risponde 200 ma con un oggetto "error" dentro: la pagina mostra l'errore
        if (!album || album.error) return null

        // I brani dentro un album non hanno il campo "album", ma SongCard e Player lo usano (in copertina e titolo), lo aggiunge a ogni brano.
        const albumInfo = {
          id: album.id,
          title: album.title,
          cover_small: album.cover_small,
          cover_medium: album.cover_medium,
        }

        return {
          id: album.id,
          title: album.title,
          cover: album.cover_big,
          releaseDate: album.release_date,
          duration: album.duration,
          artistName: album.artist.name,
          tracks: (album.tracks?.data ?? []).map((track) => ({ ...track, album: albumInfo })),
        }
      },
    }),
  }),
})

export const { useGetArtistTracksQuery, useGetAlbumQuery } = deezerApi