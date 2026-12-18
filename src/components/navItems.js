import { GoHomeFill } from 'react-icons/go'
import { FaHeart } from 'react-icons/fa'
import { MdLibraryMusic } from 'react-icons/md'

// Le voci di navigazione, scritte una volta sola e usate sia dalla Sidebar
// sia dalla MobileNavbar: aggiungere o cambiare una voce si fa solo qui.
// - icon: il componente dell'icona (la Sidebar la mostra, la barra mobile no)
// - end: true solo per "/", altrimenti Home risulterebbe attiva su ogni pagina
// - showLikedBadge: accanto alla voce compare il numero dei preferiti
export const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: GoHomeFill, end: true },
  { to: '/preferiti', label: 'Preferiti', icon: FaHeart, showLikedBadge: true },
  { to: '/playlist', label: 'Playlist', icon: MdLibraryMusic },
]
