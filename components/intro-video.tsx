"use client"

import { useRef, useState } from "react"
import { Play, RotateCcw } from "lucide-react"

// Click-to-play intro video. It never autoplays and never loops:
// it plays once each time the visitor presses play.
export function IntroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<"idle" | "playing" | "ended">("idle")

  const play = () => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    video.play()
    setState("playing")
  }

  return (
    <div className="relative mx-auto w-full max-w-xs border-2 border-[#d4a955] bg-[#0f2140] shadow-2xl">
      <video
        ref={videoRef}
        src="/crs-intro.mp4"
        poster="/crs-intro-poster.jpg"
        preload="none"
        playsInline
        controls={state === "playing"}
        onEnded={() => setState("ended")}
        className="block w-full aspect-[2/3] object-cover"
      />
      {state !== "playing" && (
        <button
          type="button"
          onClick={play}
          aria-label={state === "ended" ? "Watch the CRS intro again" : "Play the CRS intro video"}
          className="group absolute inset-0 flex flex-col items-center justify-end gap-3 pb-8 bg-gradient-to-t from-[#0a1628]/90 via-[#0a1628]/10 to-transparent"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#c41e3a] text-white shadow-lg transition-transform group-hover:scale-110">
            {state === "ended" ? <RotateCcw className="h-7 w-7" /> : <Play className="h-7 w-7 translate-x-0.5 fill-white" />}
          </span>
          <span className="text-xs font-semibold tracking-widest text-[#f0f4f8]">
            {state === "ended" ? "WATCH AGAIN" : "PLAY INTRO"}
          </span>
        </button>
      )}
    </div>
  )
}
