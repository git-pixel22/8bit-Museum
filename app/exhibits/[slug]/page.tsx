import { notFound } from "next/navigation"
import Link from "next/link"
import { AudioToggle } from "@/components/audio-toggle"
import { RickrollExhibit } from "@/components/exhibits/rickroll"
import { DancingBabyExhibit } from "@/components/exhibits/dancing-baby"
import { OldGoogleExhibit } from "@/components/exhibits/old-google"
import { GeocitiesExhibit } from "@/components/exhibits/geocities"
import { DoomExhibit } from "@/components/exhibits/doom"

const exhibits = {
  rickroll: {
    title: "RICKROLL",
    component: RickrollExhibit,
  },
  "dancing-baby": {
    title: "DANCING BABY",
    component: DancingBabyExhibit,
  },
  "old-google": {
    title: "GOOGLE 1998",
    component: OldGoogleExhibit,
  },
  geocities: {
    title: "GEOCITIES",
    component: GeocitiesExhibit,
  },
  doom: {
    title: "DOOM TERMINAL",
    component: DoomExhibit,
  },
}

export function generateStaticParams() {
  return Object.keys(exhibits).map((slug) => ({
    slug,
  }))
}

export default async function ExhibitPage({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>
}) {
  const { slug } = await params
  const exhibit = exhibits[slug as keyof typeof exhibits]

  if (!exhibit) {
    notFound()
  }

  const ExhibitComponent = exhibit.component

  return (
    <main className="scanlines min-h-screen relative">
      {/* Header nav */}
      <div className="absolute top-4 left-4 right-4 z-50 flex justify-between items-center">
        <Link
          href="/gallery"
          className="text-xs text-foreground/60 hover:text-foreground transition-colors bg-background/80 px-3 py-2 border-2 border-foreground/40"
        >
          &lt; BACK TO GALLERY
        </Link>
        <AudioToggle />
      </div>

      {/* Exhibit content */}
      <ExhibitComponent />
    </main>
  )
}
