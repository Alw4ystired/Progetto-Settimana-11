import { createSlice } from '@reduxjs/toolkit'

// Quanti brani tenere in "Ascoltati di recente"
export const RECENT_LIMIT = 12

// Vuoto per ora
const recentSlice = createSlice({
    name: 'recent',
    initialState: {
        items: [],
    },
    reducers: {},
})

export const selectRecentItems = (state) => state.recent.items

export default recentSlice.reducer