"use client"

import { useAudio } from "./audio-provider"

export function AudioToggle() {
  const { isPlaying, toggleAudio } = useAudio()

  return (
    <button
      onClick={toggleAudio}
      className="text-xs text-foreground/60 hover:text-foreground transition-colors bg-background/80 px-3 py-2 border-2 border-foreground/40"
      aria-label={isPlaying ? "Mute audio" : "Play audio"}
    >
      {isPlaying ? "🔊 MUTE" : "🔇 AUDIO"}
    </button>
  )
}
