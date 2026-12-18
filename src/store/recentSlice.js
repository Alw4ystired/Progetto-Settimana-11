import { createSlice } from '@reduxjs/toolkit'
import { playQueue } from './playerSlice.js'

// Quanti brani tenere in "Ascoltati di recente"
export const RECENT_LIMIT = 12

const recentSlice = createSlice({
    name: 'recent',
    initialState: {
        items: [],
    },
    reducers: {},
    // extraReducers: risponde ad action create da altri slice, playQueue è del playerSlice, ma la stessa action aggiorna anche questo.
    extraReducers: (builder) => {
        builder.addCase(playQueue, (state, action) => {
            const { songs, index } = action.payload
            const song = songs[index]
            if (!song) return

            // Il brano va in cima; se c'era già viene tolto dalla vecchia posizione,
            // così non compare due volte. slice tiene solo i primi RECENT_LIMIT.
            const others = state.items.filter((item) => item.id !== song.id)
            state.items = [song, ...others].slice(0, RECENT_LIMIT)
        })
    },
})

export const selectRecentItems = (state) => state.recent.items

export default recentSlice.reducer