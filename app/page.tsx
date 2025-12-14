"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        router.push("/gallery")
      }
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [router])

  return (
    <main className="scanlines min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background pixel grid effect */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #00ff41 0px, #00ff41 1px, transparent 1px, transparent 8px), repeating-linear-gradient(90deg, #00ff41 0px, #00ff41 1px, transparent 1px, transparent 8px)",
          backgroundSize: "8px 8px",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl pixel-fade-in">
        {/* Title */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl mb-8 text-primary drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">
          8-BIT
          <br />
          INTERNET
          <br />
          MUSEUM
        </h1>

        {/* Subtitle */}
        <p className="text-xs md:text-sm text-secondary mb-12 leading-relaxed drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">
          Preserving the legendary
          <br className="md:hidden" /> moments of the early internet
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="/gallery"
            className="group relative px-8 py-4 bg-primary text-background border-4 border-primary hover:bg-transparent hover:text-primary transition-all duration-200 text-sm min-w-[200px] drop-shadow-[0_0_20px_rgba(255,0,255,0.5)]"
          >
            <span className="relative z-10">&gt; ENTER MUSEUM</span>
          </Link>

          <Link
            href="/about"
            className="group relative px-8 py-4 bg-transparent text-secondary border-4 border-secondary hover:bg-secondary hover:text-background transition-all duration-200 text-sm min-w-[200px] drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]"
          >
            <span className="relative z-10">&gt; ABOUT</span>
          </Link>
        </div>

        {/* Instruction hint */}
        <p className="text-xs text-foreground/60 mt-16 blink">[PRESS ENTER TO BEGIN]</p>
      </div>

      {/* Decorative pixel corners */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-accent" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-accent" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-accent" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-accent" />
    </main>
  )
}
