"use client"

import { createContext, useContext, useState, useRef, useEffect, type ReactNode } from "react"

interface AudioContextType {
  isPlaying: boolean
  toggleAudio: () => void
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pokemon-center-rtY2u6YJq0fI5yfYv01yc5t3ayU4rn.mp3")
      audioRef.current.loop = true
      audioRef.current.volume = 0.3
    }

    if (isPlaying) {
      audioRef.current.play().catch((err) => console.error("Audio play failed:", err))
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying])

  const toggleAudio = () => setIsPlaying((prev) => !prev)

  return <AudioContext.Provider value={{ isPlaying, toggleAudio }}>{children}</AudioContext.Provider>
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider")
  }
  return context
}
