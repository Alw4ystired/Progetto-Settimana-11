import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  IoPlay,
  IoPause,
  IoPlaySkipBack,
  IoPlaySkipForward,
  IoShuffle,
  IoRepeat,
  IoVolumeHigh,
  IoVolumeLow,
  IoVolumeMute,
} from 'react-icons/io5'
import {
  playQueue,
  togglePlay,
  setPlaying,
  toggleRepeat,
  setVolume,
  selectPlayer,
  selectCurrentSong,
} from '../store/playerSlice.js'
import { formatTime } from '../utils/formatTime.js'

// Secondi oltre i quali "Precedente" fa ripartire il brano invece di tornare indietro
const RESTART_THRESHOLD = 3
// Secondi di salto con le frecce sulla barra di avanzamento
const SEEK_STEP = 5

function Player() {
  const dispatch = useDispatch()
  const { queue, index, isPlaying, repeat, volume } = useSelector(selectPlayer)
  const currentSong = useSelector(selectCurrentSong)

  // useRef dà accesso diretto all'elemento <audio> del DOM:
  // play(), pause(), currentTime e volume sono suoi metodi e proprietà
  const audioRef = useRef(null)

  // Tempo e durata cambiano 4 volte al secondo e servono solo qui:
  // stato locale, in Redux sarebbero solo rumore
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const hasSong = currentSong !== null
  const hasPrevious = index > 0
  const hasNext = index < queue.length - 1

  // Precedente, Successivo e fine brano passano da playQueue con un altro indice:
  // così anche recentSlice registra ogni brano che parte
  const playAt = (newIndex) => dispatch(playQueue({ songs: queue, index: newIndex }))

  // 1) Brano nuovo: si cambia la sorgente dell'audio
  useEffect(() => {
    const audio = audioRef.current
    if (!currentSong) return

    // Alcuni brani non hanno l'anteprima: si salta al successivo
    if (!currentSong.preview) {
      if (index < queue.length - 1) {
        dispatch(playQueue({ songs: queue, index: index + 1 }))
      } else {
        dispatch(setPlaying(false))
      }
      return
    }

    audio.src = currentSong.preview
  }, [currentSong, index, queue, dispatch])

  // 2) Play/pausa: segue isPlaying dello store (gira dopo l'effetto 1,
  //    quindi con un brano nuovo la sorgente è già quella giusta)
  useEffect(() => {
    const audio = audioRef.current
    if (!currentSong?.preview) return

    if (isPlaying) {
      // play() restituisce una Promise: il browser può rifiutarla (blocco autoplay).
      // AbortError arriva quando si cambia brano mentre il vecchio carica: non è un problema.
      const playPromise = audio.play()
      if (playPromise) {
        playPromise.catch((error) => {
          if (error.name !== 'AbortError') dispatch(setPlaying(false))
        })
      }
    } else {
      audio.pause()
    }
  }, [isPlaying, currentSong, dispatch])

  // 3) Volume e ripeti: si copiano dallo store all'elemento audio
  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    // Con loop attivo, a fine brano l'audio ricomincia da solo
    audioRef.current.loop = repeat
  }, [repeat])

  // ===== Eventi del DOM sull'elemento <audio> =====
  // loadstart parte appena cambia la sorgente: tempo e durata ripartono da zero
  const handleLoadStart = () => {
    setCurrentTime(0)
    setDuration(0)
  }
  const handleTimeUpdate = () => setCurrentTime(audioRef.current.currentTime)
  const handleLoadedMetadata = () => setDuration(audioRef.current.duration)

  // Passaggio automatico al brano dopo (con "ripeti" attivo questo evento non arriva)
  const handleEnded = () => {
    if (hasNext) {
      playAt(index + 1)
    } else {
      dispatch(setPlaying(false))
    }
  }

  // ===== Controlli =====
  const handlePrevious = () => {
    const audio = audioRef.current
    // Come Spotify: dopo i primi secondi, o sul primo brano, ricomincia quello corrente
    if (audio.currentTime > RESTART_THRESHOLD || !hasPrevious) {
      audio.currentTime = 0
    } else {
      playAt(index - 1)
    }
  }

  const handleNext = () => {
    if (hasNext) playAt(index + 1)
  }

  // Sposta l'audio al secondo indicato, senza uscire dai limiti del brano
  const seekTo = (seconds) => {
    const audio = audioRef.current
    if (!audio.duration) return
    audio.currentTime = Math.min(Math.max(seconds, 0), audio.duration)
    setCurrentTime(audio.currentTime)
  }

  // Barra cliccabile: la posizione del clic diventa una percentuale della durata
  const handleProgressClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    seekTo(ratio * audioRef.current.duration)
  }

  // Da tastiera: frecce sinistra/destra spostano di qualche secondo
  const handleProgressKeyDown = (event) => {
    if (event.key === 'ArrowRight') seekTo(audioRef.current.currentTime + SEEK_STEP)
    if (event.key === 'ArrowLeft') seekTo(audioRef.current.currentTime - SEEK_STEP)
  }

  const progressPercent = duration ? (currentTime / duration) * 100 : 0
  const VolumeIcon = volume === 0 ? IoVolumeMute : volume < 0.5 ? IoVolumeLow : IoVolumeHigh

  return (
    <footer className="app-player">
      {/* L'elemento audio non si vede: lo comandano i pulsanti */}
      <audio
        ref={audioRef}
        onLoadStart={handleLoadStart}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      {/* Sinistra: il brano in riproduzione */}
      <div className="player-song">
        {hasSong ? (
          <>
            <img
              src={currentSong.album.cover_small}
              alt={`Copertina di ${currentSong.album.title}`}
              className="player-cover"
            />
            <div className="player-song-info">
              <p className="player-title" title={currentSong.title}>
                {currentSong.title}
              </p>
              <p className="player-artist">{currentSong.artist.name}</p>
            </div>
          </>
        ) : (
          <p className="player-empty">Nessun brano in riproduzione</p>
        )}
      </div>

      {/* Centro: controlli e barra di avanzamento */}
      <div className="player-center">
        <div className="player-controls">
          {/* Il pulsante c'è già, l'effetto sarà scritto con gli extra */}
          <button type="button" className="player-button" disabled aria-label="Riproduzione casuale">
            <IoShuffle aria-hidden="true" />
          </button>
          <button
            type="button"
            className="player-button"
            onClick={handlePrevious}
            disabled={!hasSong}
            aria-label="Brano precedente"
          >
            <IoPlaySkipBack aria-hidden="true" />
          </button>
          <button
            type="button"
            className="player-button player-play"
            onClick={() => dispatch(togglePlay())}
            disabled={!hasSong}
            aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
          >
            {isPlaying ? <IoPause aria-hidden="true" /> : <IoPlay aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="player-button"
            onClick={handleNext}
            disabled={!hasNext}
            aria-label="Brano successivo"
          >
            <IoPlaySkipForward aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`player-button ${repeat ? 'is-active' : ''}`}
            onClick={() => dispatch(toggleRepeat())}
            aria-pressed={repeat}
            aria-label="Ripeti il brano"
          >
            <IoRepeat aria-hidden="true" />
          </button>
        </div>

        <div className="player-progress">
          <span className="player-time">{formatTime(currentTime)}</span>
          <div
            className="progress-bar"
            onClick={handleProgressClick}
            onKeyDown={handleProgressKeyDown}
            role="slider"
            tabIndex={hasSong ? 0 : -1}
            aria-label="Avanzamento del brano"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            aria-valuetext={`${formatTime(currentTime)} di ${formatTime(duration)}`}
          >
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Destra: volume */}
      <div className="player-volume">
        <VolumeIcon aria-hidden="true" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => dispatch(setVolume(Number(event.target.value)))}
          aria-label="Volume"
          className="volume-slider"
        />
      </div>
    </footer>
  )
}

export default Player