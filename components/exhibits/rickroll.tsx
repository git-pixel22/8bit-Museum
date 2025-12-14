"use client"

export function RickrollExhibit() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-b from-background to-[#1a0a1a]">
      <div className="max-w-3xl w-full text-center pixel-fade-in">
        <div className="mb-8">
          <div className="text-6xl mb-4">🎵</div>
          <h1 className="text-3xl md:text-5xl text-primary mb-8 drop-shadow-[0_0_20px_rgba(255,0,255,0.8)]">
            RICKROLL
          </h1>
        </div>

        <div className="bg-muted border-4 border-primary p-8 mb-8 text-left">
          <p className="text-xs md:text-sm text-secondary leading-relaxed mb-6">YOU JUST GOT RICKROLLED!</p>

          <div className="space-y-4 text-xs text-foreground/80 leading-relaxed">
            <p>
              The Rickroll began in 2007 on 4chan when users would post links promising interesting content, only to
              redirect to Rick Astley&apos;s &quot;Never Gonna Give You Up&quot; music video.
            </p>
            <p>
              It became one of the internet&apos;s most enduring memes, transcending its origins to become a cultural
              phenomenon that continues to surprise unsuspecting victims to this day.
            </p>
            <p className="text-accent">
              &gt; NEVER GONNA GIVE YOU UP
              <br />
              &gt; NEVER GONNA LET YOU DOWN
              <br />
              &gt; NEVER GONNA RUN AROUND
              <br />
              &gt; AND DESERT YOU
            </p>
          </div>
        </div>

        <div className="text-xs text-foreground/60">
          <p>EST. 2007 • STATUS: IMMORTAL</p>
        </div>
      </div>
    </div>
  )
}
