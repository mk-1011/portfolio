"use client"
import { useEffect, useRef, useState } from "react"
import { GLITCH_CHARS } from "@/lib/utils"

const PORTRAIT = [
  "  ╭──────────────────────────╮  ",
  "  │  ╭────────────────────╮  │  ",
  "  │  │  ╭──────────────╮  │  │  ",
  "  │  │  │  ★  ★  ★  ★  │  │  │  ",
  "  │  │  │              │  │  │  ",
  "  │  │  │  ◕        ◕  │  │  │  ",
  "  │  │  │      ω       │  │  │  ",
  "  │  │  │   \\  ◡◡  /   │  │  │  ",
  "  │  │  │  ╰────────╯  │  │  │  ",
  "  │  │  ╰──────────────╯  │  │  ",
  "  │  │   ╱╱╱╱╱╱╱╱╱╱╱╱   │  │  ",
  "  │  │  ╱  M . K  ✿  ╲  │  │  ",
  "  │  │  ╲ ╱╲╱╲╱╲╱╲╱╲╱   │  │  ",
  "  │  ╰────────────────────╯  │  ",
  "  │  ≺ CS · AI · UF 2027 ≻  │  ",
  "  │  ≺  Python · Neo4j · ♟  ≻  │  ",
  "  ╰──────────────────────────╯  ",
  "  ✦  hello world! ( ＾◡＾)っ  ✦  ",
]

export default function AsciiArt({ className = "" }: { className?: string }) {
  const [lines, setLines] = useState<string[]>(PORTRAIT.map(() => ""))
  const [built, setBuilt] = useState(false)
  const rafRef = useRef<number>(0)
  const glitchTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    // Build character by character
    let lineI = 0
    let charI = 0
    const interval = setInterval(() => {
      if (lineI >= PORTRAIT.length) {
        clearInterval(interval)
        setBuilt(true)
        return
      }
      const snapLine = lineI
      const snapChar = charI
      setLines((prev) => {
        const next = [...prev]
        if (PORTRAIT[snapLine] !== undefined) {
          next[snapLine] = PORTRAIT[snapLine].slice(0, snapChar + 1)
        }
        return next
      })
      charI++
      if (charI >= (PORTRAIT[lineI]?.length ?? 0)) {
        lineI++
        charI = 0
      }
    }, 14)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!built) return
    // Periodic glitch
    glitchTimer.current = setInterval(() => {
      const gLineIdx = Math.floor(Math.random() * PORTRAIT.length)
      const original = PORTRAIT[gLineIdx]
      let glitched = original
        .split("")
        .map((c) =>
          Math.random() < 0.25
            ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
            : c
        )
        .join("")

      setLines((prev) => {
        const next = [...prev]
        next[gLineIdx] = glitched
        return next
      })

      setTimeout(() => {
        setLines((prev) => {
          const next = [...prev]
          next[gLineIdx] = original
          return next
        })
      }, 80)
    }, 2800)

    return () => { if (glitchTimer.current) clearInterval(glitchTimer.current) }
  }, [built])

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Scanline overlay */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden z-10"
        aria-hidden
      >
        <div
          className="absolute left-0 w-full h-8 animate-scanline"
          style={{
            background:
              "linear-gradient(transparent, rgba(0,217,187,0.04) 50%, transparent)",
          }}
        />
      </div>
      <pre
        className="ascii-art leading-snug select-none text-[11px] sm:text-sm md:text-base"
        style={{ textShadow: "0 0 10px rgba(0,217,187,0.35)" }}
      >
        {lines.map((line, i) => {
          const isBottom  = i >= PORTRAIT.length - 2
          const isFace    = i >= 4 && i <= 8
          const isStar    = i === 3
          const color = isBottom
            ? "#00fff0"
            : isStar
            ? "#f59e0b"
            : isFace
            ? "#00d9bb"
            : "rgba(0,217,187,0.65)"
          return (
            <div key={i} style={{ color, transition: "color 0.1s" }}>
              {line}
            </div>
          )
        })}
      </pre>
    </div>
  )
}
