import Link from "next/link"
import { ExhibitCard } from "@/components/exhibit-card"

const exhibits = [
  {
    slug: "rickroll",
    title: "RICKROLL",
    description: "Never gonna give you up",
    year: "2007",
    color: "#ff0080",
  },
  {
    slug: "dancing-baby",
    title: "DANCING BABY",
    description: "The first viral sensation",
    year: "1996",
    color: "#00ffff",
  },
  {
    slug: "old-google",
    title: "GOOGLE 1998",
    description: "Where it all began",
    year: "1998",
    color: "#ffff00",
  },
  {
    slug: "geocities",
    title: "GEOCITIES",
    description: "Under construction forever",
    year: "1994",
    color: "#00ff41",
  },
  {
    slug: "doom",
    title: "DOOM TERMINAL",
    description: "ASCII adventure awaits",
    year: "1993",
    color: "#ff4400",
  },
]

export default function Gallery() {
  return (
    <main className="scanlines min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center pixel-fade-in">
          <Link
            href="/"
            className="inline-block text-xs text-foreground/60 hover:text-foreground mb-6 transition-colors"
          >
            &lt; BACK TO HOME
          </Link>
          <h1 className="text-2xl md:text-4xl text-primary mb-4 drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">
            MUSEUM GALLERY
          </h1>
          <p className="text-xs text-secondary">SELECT AN EXHIBIT TO EXPLORE</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {exhibits.map((exhibit, index) => (
            <ExhibitCard key={exhibit.slug} exhibit={exhibit} index={index} />
          ))}
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-foreground/40 mt-16">
          <p>WELCOME • ENTER TO SELECT</p>
        </div>
      </div>
    </main>
  )
}
