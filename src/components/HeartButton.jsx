import { useDispatch, useSelector } from 'react-redux'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { toggleLike, selectIsLiked } from '../store/likedSlice.js'

function HeartButton({ song }) {
  const dispatch = useDispatch()
  const isLiked = useSelector(selectIsLiked(song.id))

  return (
    <button
      type="button"
      className={`heart-button ${isLiked ? 'is-liked' : ''}`}
      onClick={() => dispatch(toggleLike(song))}
      aria-pressed={isLiked}
      aria-label={isLiked ? `Togli ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
    >
      {/* Cuore pieno se è nei preferiti, vuoto se no */}
      {isLiked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
    </button>
  )
}

export default HeartButton
