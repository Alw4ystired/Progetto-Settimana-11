// Trasforma dei secondi in testo: 334 diventa 5:34, 3725 diventa 1:02:05
export const formatTime = (totalSeconds) => {
    // Niente numeri negativi, decimali o valori mancanti
    const safeSeconds = Math.max(0, Math.floor(totalSeconds || 0))

    const hours = Math.floor(safeSeconds / 3600)
    const minutes = Math.floor((safeSeconds % 3600) / 60)
    const seconds = safeSeconds % 60

    // padStart aggiunge lo zero davanti: 4 diventa 04
    const twoDigits = (value) => String(value).padStart(2, '0')

    if (hours > 0) {
        return `${hours}:${twoDigits(minutes)}:${twoDigits(seconds)}`
    }
    return `${minutes}:${twoDigits(seconds)}`
}  