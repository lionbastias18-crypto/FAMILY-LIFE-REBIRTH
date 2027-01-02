import { useEffect, useRef, useState } from 'react'
import './backgroundAudio.css'

const AUDIO_SRC = '/audio/Late%20Desk%20Rain.mp3'
const VOLUME_KEY = 'family-life-background-volume-v1'
const MUTED_KEY = 'family-life-background-muted-v1'

function readVolume(): number {
  try {
    const value = Number(localStorage.getItem(VOLUME_KEY))
    return Number.isFinite(value) && localStorage.getItem(VOLUME_KEY) !== null
      ? Math.min(1, Math.max(0, value))
      : 0.28
  } catch {
    return 0.28
  }
}

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTED_KEY) === 'true'
  } catch {
    return false
  }
}

export default function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [volume, setVolume] = useState(readVolume)
  const [muted, setMuted] = useState(readMuted)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC)
    audio.loop = true
    audio.preload = 'none'
    audio.volume = volume
    audio.muted = muted
    audioRef.current = audio

    const startPlayback = () => {
      if (!audio.paused) return
      void audio.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }

    // Los navegadores móviles pueden bloquear el autoplay hasta el primer gesto.
    startPlayback()
    document.addEventListener('pointerdown', startPlayback)
    document.addEventListener('keydown', startPlayback)

    const handlePlay = () => setPlaying(true)
    const handlePause = () => setPlaying(false)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)

    return () => {
      document.removeEventListener('pointerdown', startPlayback)
      document.removeEventListener('keydown', startPlayback)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.pause()
      audioRef.current = null
    }
    // La instancia debe vivir durante toda la sesión, sin reiniciarse al cambiar de escena.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = volume
      audio.muted = muted
    }
    try {
      localStorage.setItem(VOLUME_KEY, String(volume))
      localStorage.setItem(MUTED_KEY, String(muted))
    } catch {
      // La música sigue funcionando aunque el almacenamiento no esté disponible.
    }
  }, [volume, muted])

  const toggleMuted = () => {
    const nextMuted = !muted
    setMuted(nextMuted)
    const audio = audioRef.current
    if (audio && !nextMuted && audio.paused) {
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }

  return (
    <aside className="background-audio" aria-label="Música ambiental">
      <button
        className="background-audio-toggle"
        type="button"
        onClick={toggleMuted}
        aria-label={muted ? 'Activar música de fondo' : 'Silenciar música de fondo'}
        title={muted ? 'Activar música' : 'Silenciar música'}
      >
        <span aria-hidden="true">{muted ? '♪̸' : '♫'}</span>
        <span>{muted ? 'Música apagada' : playing ? 'Lo-Fi' : 'Lo-Fi · iniciar'}</span>
      </button>
      <label className="background-audio-volume">
        <span className="sr-only">Volumen de música ambiental</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={event => setVolume(Number(event.target.value))}
          aria-label="Volumen de música ambiental"
        />
      </label>
    </aside>
  )
}
