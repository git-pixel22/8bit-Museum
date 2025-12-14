"use client"

export function OldGoogleExhibit() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-[#ffffff]">
      <div className="max-w-3xl w-full text-center pixel-fade-in">
        <div className="mb-8">
          <h1
            className="text-4xl md:text-6xl mb-4"
            style={{
              fontFamily: "serif",
              color: "#000000",
            }}
          >
            <span style={{ color: "#0066cc" }}>G</span>
            <span style={{ color: "#FF0000" }}>o</span>
            <span style={{ color: "#FFD800" }}>o</span>
            <span style={{ color: "#0066cc" }}>g</span>
            <span style={{ color: "#00A000" }}>l</span>
            <span style={{ color: "#FF0000" }}>e</span>
            <span style={{ color: "#000000" }}>!</span>
          </h1>
        </div>

        <div className="bg-[#f0f0f0] border-2 border-[#cccccc] p-8 mb-8 text-left">
          <div className="bg-white border border-[#cccccc] p-4 mb-6">
            <input
              type="text"
              placeholder="Search the web..."
              className="w-full text-sm text-black bg-transparent outline-none"
              style={{ fontFamily: "Arial, sans-serif" }}
            />
          </div>

          <div className="space-y-4 text-xs text-black leading-relaxed" style={{ fontFamily: "Arial, sans-serif" }}>
            <p style={{ color: "#666666" }}>
              Welcome to Google&apos;s 1998 interface - a simpler time when search engines were just beginning to change
              the world.
            </p>
            <ul className="list-disc list-inside space-y-2" style={{ color: "#0066cc" }}>
              <li>No ads, no tracking, no AI</li>
              <li>Just 10 blue links per page</li>
              <li>PageRank was revolutionary</li>
              <li>Founded in a garage</li>
            </ul>
            <p style={{ color: "#666666" }}>
              This minimalist design helped Google load faster than competitors on slow dial-up connections, giving it a
              crucial advantage in the early internet era.
            </p>
          </div>
        </div>

        <div className="text-xs" style={{ color: "#666666", fontFamily: "Arial, sans-serif" }}>
          <p>GOOGLE INC. © 1998 • BETA VERSION</p>
        </div>
      </div>
    </div>
  )
}
