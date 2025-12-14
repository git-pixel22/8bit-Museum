"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

interface Exhibit {
  slug: string
  title: string
  description: string
  year: string
  color: string
}

export function ExhibitCard({ exhibit, index }: { exhibit: Exhibit; index: number }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Stagger animation on mount
    const timer = setTimeout(() => setMounted(true), index * 100)
    return () => clearTimeout(timer)
  }, [index])

  return (
    <Link
      href={`/exhibits/${exhibit.slug}`}
      className={`group block p-6 bg-muted border-4 hover:scale-105 transition-all duration-200 ${mounted ? "pixel-fade-in" : "opacity-0"}`}
      style={{
        borderColor: exhibit.color,
        boxShadow: `0 0 20px ${exhibit.color}40`,
      }}
    >
      <div className="flex flex-col h-full">
        {/* Year badge */}
        <div
          className="text-xs mb-4 inline-block px-3 py-1 border-2 self-start"
          style={{ borderColor: exhibit.color, color: exhibit.color }}
        >
          {exhibit.year}
        </div>

        {/* Title */}
        <h2 className="text-lg md:text-xl mb-4 group-hover:glitch" style={{ color: exhibit.color }}>
          {exhibit.title}
        </h2>

        {/* Description */}
        <p className="text-xs text-foreground/70 leading-relaxed mb-4 flex-grow">{exhibit.description}</p>

        {/* View button */}
        <div className="text-xs text-foreground/50 group-hover:text-foreground transition-colors">
          &gt; ENTER EXHIBIT_
        </div>
      </div>
    </Link>
  )
}
