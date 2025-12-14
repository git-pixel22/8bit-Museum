"use client"

import { useState, useEffect } from "react"

export function DoomExhibit() {
  const [text, setText] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  const fullText = `> DOOM TERMINAL v1.0
> COPYRIGHT 1993 ID SOFTWARE
> 
> INITIALIZING...
> 
> LOADING WEAPONS: [##########] 100%
> LOADING DEMONS: [##########] 100%
> LOADING HELL: [##########] 100%
>
> SYSTEM READY
>
> In 1993, DOOM revolutionized gaming
> and changed the internet forever.
>
> - First major game distributed online
> - Pioneer of multiplayer deathmatch
> - Spawned the term "DOOM clone"
> - Downloaded 10M+ times in first year
> - Created the FPS genre
>
> DOOM proved the internet could be
> used for distributing large files
> and connecting players worldwide.
>
> It wasn't just a game.
> It was a cultural phenomenon that
> defined a generation of gamers.
>
> RIP AND TEAR UNTIL IT IS DONE.
>
> _`

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 30)

    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => {
      clearInterval(timer)
      clearInterval(cursorTimer)
    }
  }, [fullText])

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black">
      <div className="w-full max-w-4xl">
        <div
          className="bg-[#0a0a0a] border-4 border-[#ff4400] p-8 pixel-fade-in"
          style={{
            boxShadow: "0 0 40px rgba(255, 68, 0, 0.5)",
          }}
        >
          <pre className="text-xs md:text-sm text-[#ff4400] leading-relaxed whitespace-pre-wrap break-words font-mono">
            {text}
            {showCursor && <span className="inline-block w-2 h-4 bg-[#ff4400] ml-1" />}
          </pre>
        </div>
      </div>
    </div>
  )
}
