import { useSelector } from 'react-redux'
import { Badge } from 'react-bootstrap'
import { selectLikedCount } from '../store/likedSlice.js'

// Numero dei preferiti accanto alla voce "Preferiti", Sidebar e barra mobile usano lo stesso componente e lo stesso selettore
function LikedBadge() {
  const count = useSelector(selectLikedCount)

  // Con zero preferiti il badge non si mostra (come nello screenshot)
  if (count === 0) return null

  return (
    <Badge pill bg="success" className="liked-badge">
      {count}
      <span className="visually-hidden"> brani nei preferiti</span>
    </Badge>
  )
}

export default LikedBadge
