"use client"

export function DancingBabyExhibit() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-b from-background to-[#0a1a1a]">
      <div className="max-w-3xl w-full text-center pixel-fade-in">
        <div className="mb-8">
          <div className="text-6xl mb-4">👶</div>
          <h1 className="text-3xl md:text-5xl text-secondary mb-8 drop-shadow-[0_0_20px_rgba(0,255,255,0.8)]">
            DANCING BABY
          </h1>
        </div>

        <div className="bg-muted border-4 border-secondary p-8 mb-8 text-left">
          <p className="text-xs md:text-sm text-accent leading-relaxed mb-6">THE FIRST VIRAL INTERNET SENSATION</p>

          <div className="space-y-4 text-xs text-foreground/80 leading-relaxed">
            <p>
              In 1996, before YouTube, before social media, there was the Dancing Baby. A 3D-rendered animation of a
              baby doing the cha-cha that spread across email chains and early websites.
            </p>
            <p>
              Created as a demo for Character Studio software, it became famous when it appeared on the TV show Ally
              McBeal. The Dancing Baby (also known as &quot;Baby Cha-Cha&quot;) is considered one of the earliest
              internet memes.
            </p>
            <p className="text-secondary">
              &gt; FILE FORMAT: .GIF
              <br />
              &gt; FILE SIZE: ~150KB (HUGE IN 1996!)
              <br />
              &gt; DOWNLOAD TIME: ~45 SECONDS ON 56K MODEM
            </p>
          </div>
        </div>

        <div className="text-xs text-foreground/60">
          <p>EST. 1996 • THE ORIGINAL VIRAL VIDEO</p>
        </div>
      </div>
    </div>
  )
}
