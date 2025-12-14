"use client"

export function GeocitiesExhibit() {
  return (
    <div
      className="min-h-screen p-8 bg-[#ffff00]"
      style={{
        backgroundImage: "url(/placeholder.svg?height=100&width=100&query=tiled+stars+pattern)",
        backgroundRepeat: "repeat",
        backgroundSize: "100px",
      }}
    >
      <div className="max-w-4xl mx-auto pixel-fade-in">
        {/* Marquee header */}
        <div className="bg-[#ff00ff] border-4 border-[#00ffff] p-4 mb-8 overflow-hidden">
          <h1 className="text-2xl md:text-4xl text-[#ffff00] text-center animate-pulse">
            ★ WELCOME TO MY GEOCITIES PAGE ★
          </h1>
        </div>

        {/* Main content */}
        <div className="bg-[#ffffff] border-4 border-[#ff0000] p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-4xl">🚧</div>
            <h2 className="text-xl text-[#ff0000]">UNDER CONSTRUCTION</h2>
            <div className="text-4xl">🚧</div>
          </div>

          <div className="space-y-4 text-xs text-black leading-relaxed">
            <p style={{ color: "#0000ff" }}>
              <strong>WELCOME TO MY HOMEPAGE!</strong> You are visitor number 000001 (the counter is broken lol)
            </p>

            <div className="bg-[#00ffff] border-2 border-black p-4">
              <p className="text-[#ff0000] font-bold mb-2">ABOUT GEOCITIES:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Free web hosting from 1994-2009</li>
                <li>30MB of space (wow!)</li>
                <li>Organized into themed &quot;neighborhoods&quot;</li>
                <li>Featured guest books, hit counters, MIDI music</li>
                <li>Peak users: 38 million websites</li>
              </ul>
            </div>

            <p style={{ color: "#008000" }}>
              Geocities democratized web publishing, letting anyone create a website for free. The wild, creative chaos
              of amateur web design became an iconic part of early internet culture.
            </p>

            <div className="flex gap-4 items-center justify-center my-4">
              <div className="text-2xl animate-bounce">←</div>
              <div className="text-2xl animate-bounce" style={{ animationDelay: "0.1s" }}>
                NEW
              </div>
              <div className="text-2xl animate-bounce" style={{ animationDelay: "0.2s" }}>
                →
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs bg-[#c0c0c0] border-4 border-black p-4">
          <p className="text-black">Best viewed in Netscape Navigator 4.0 at 800x600 resolution</p>
          <p className="text-[#0000ff] mt-2">Last updated: Never (it&apos;s always under construction!)</p>
        </div>
      </div>
    </div>
  )
}
