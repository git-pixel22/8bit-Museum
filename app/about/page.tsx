import Link from "next/link"

export default function About() {
  return (
    <main className="scanlines min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12 pixel-fade-in">
          <Link
            href="/"
            className="inline-block text-xs text-foreground/60 hover:text-foreground mb-6 transition-colors"
          >
            &lt; BACK TO HOME
          </Link>
          <h1 className="text-3xl md:text-5xl text-primary mb-4 drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">ABOUT</h1>
        </div>

        {/* Content */}
        <div className="space-y-8 text-xs md:text-sm leading-relaxed">
          <section className="bg-muted border-4 border-secondary p-6">
            <h2 className="text-xl text-secondary mb-4">THE MISSION</h2>
            <p className="text-foreground/80 mb-4">
              The 8-Bit Internet Museum is a nostalgic tribute to the early days of the internet - a time when websites
              had &lt;blink&gt; tags, visitor counters, and MIDI background music.
            </p>
            <p className="text-foreground/80">
              We preserve and celebrate the legendary moments, memes, and cultural phenomena that defined the early
              internet era, from 1990s viral sensations to the birth of modern web giants.
            </p>
          </section>

          <section className="bg-muted border-4 border-accent p-6">
            <h2 className="text-xl text-accent mb-4">TECHNICAL DETAILS</h2>
            <ul className="space-y-2 text-foreground/80">
              <li>&gt; Built with Next.js 14 App Router</li>
              <li>&gt; Pure frontend - zero backend required</li>
              <li>&gt; Static rendering for blazing fast performance</li>
              <li>&gt; Optimized for Vercel deployment</li>
              <li>&gt; Styled with Tailwind CSS</li>
              <li>&gt; Pixel-perfect retro aesthetics</li>
              <li>&gt; Keyboard navigation support</li>
              <li>&gt; CRT scanline effects</li>
            </ul>
          </section>

          <section className="bg-muted border-4 border-primary p-6">
            <h2 className="text-xl text-primary mb-4">THE PARADOX</h2>
            <p className="text-foreground/80 mb-4">
              This museum celebrates the slow, quirky internet of the past while leveraging the fastest modern web
              technologies. It&apos;s retro aesthetics with cutting-edge performance.
            </p>
            <p className="text-secondary">
              Because the best way to honor the past is to build something that loads faster than a 1990s webpage ever
              could. 🚀
            </p>
          </section>

          <section className="text-center pt-8">
            <p className="text-xs text-foreground/60">
              MADE WITH ♥ FOR THE INTERNET
              <br />
              EST. 2024 • FOREVER UNDER CONSTRUCTION
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
