"use client"
import { useEffect, useRef, useState } from "react"
import { GLITCH_CHARS } from "@/lib/utils"

const PORTRAIT = [
  "  ╔══════════════════╗  ",
  "  ║ ░░░░░░░░░░░░░░░ ║  ",
  "  ║ ░  ▓▓▓▓▓▓▓▓  ░ ║  ",
  "  ║ ░ ▓          ▓ ░ ║  ",
  "  ║ ░ ▓  ◈    ◈  ▓ ░ ║  ",
  "  ║ ░ ▓    ──    ▓ ░ ║  ",
  "  ║ ░ ▓  ╌╌╌╌╌  ▓ ░ ║  ",
  "  ║ ░  ▓▓▓▓▓▓▓▓  ░ ║  ",
  "  ║ ░░▓▓▓▓▓▓▓▓▓▓░░ ║  ",
  "  ║ ░░▓▓▓▓▓▓▓▓▓▓░░ ║  ",
  "  ╚══════════════════╝  ",
  "   [ MANASA  KALLAM ]   ",
  "   > CS ∙ AI ∙ UF 27   ",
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
        className={`ascii-art text-teal/80 text-xs sm:text-sm leading-relaxed select-none`}
        style={{ textShadow: "0 0 8px var(--color-teal-glow)" }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            className={i === PORTRAIT.length - 1 || i === PORTRAIT.length - 2 ? "text-teal" : ""}
          >
            {line}
          </div>
        ))}
      </pre>
    </div>
  )
}
