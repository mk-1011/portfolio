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
  const [lines, setLines]       = useState<string[]>(PORTRAIT.map(() => ""))
  const [built, setBuilt]       = useState(false)
  const [hover, setHover]       = useState<{ x: number; y: number } | null>(null)
  const containerRef            = useRef<HTMLDivElement>(null)
  const glitchTimer             = useRef<ReturnType<typeof setInterval> | null>(null)

  // ── Build character-by-character ──────────────────────────────
  useEffect(() => {
    let lineI = 0, charI = 0
    const interval = setInterval(() => {
      if (lineI >= PORTRAIT.length) { clearInterval(interval); setBuilt(true); return }
      const snapLine = lineI, snapChar = charI
      setLines((prev) => {
        const next = [...prev]
        if (PORTRAIT[snapLine] !== undefined)
          next[snapLine] = PORTRAIT[snapLine].slice(0, snapChar + 1)
        return next
      })
      charI++
      if (charI >= (PORTRAIT[lineI]?.length ?? 0)) { lineI++; charI = 0 }
    }, 14)
    return () => clearInterval(interval)
  }, [])

  // ── Periodic glitch ───────────────────────────────────────────
  useEffect(() => {
    if (!built) return
    glitchTimer.current = setInterval(() => {
      const idx      = Math.floor(Math.random() * PORTRAIT.length)
      const original = PORTRAIT[idx]
      const glitched = original.split("").map((c) =>
        Math.random() < 0.25
          ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          : c
      ).join("")
      setLines((prev) => { const n = [...prev]; n[idx] = glitched; return n })
      setTimeout(() => {
        setLines((prev) => { const n = [...prev]; n[idx] = original; return n })
      }, 80)
    }, 2800)
    return () => { if (glitchTimer.current) clearInterval(glitchTimer.current) }
  }, [built])

  // ── Cursor tracking ───────────────────────────────────────────
  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    setHover({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top)  / rect.height,
    })
  }

  return (
    <div
      ref={containerRef}
      className={`relative inline-block cursor-crosshair ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setHover(null)}
    >
      {/* Scanline overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden>
        <div
          className="absolute left-0 w-full h-8 animate-scanline"
          style={{ background: "linear-gradient(transparent, rgba(0,217,187,0.04) 50%, transparent)" }}
        />
      </div>

      <pre
        className="ascii-art leading-snug select-none text-[11px] sm:text-sm md:text-base"
        style={{ textShadow: "0 0 10px rgba(0,217,187,0.35)" }}
      >
        {lines.map((line, i) => {
          const lineY  = i / (PORTRAIT.length - 1)
          const distY  = hover ? Math.abs(lineY - hover.y) : 1
          // Lens distortion: shift toward cursor x, decays with distance
          const shift  = hover ? (hover.x - 0.5) * 14 * Math.exp(-distY * 4.5) : 0
          // Brightness spike near cursor
          const bright = hover ? 1 + 0.9 * Math.exp(-distY * 3.8) : 1

          const isBottom = i >= PORTRAIT.length - 2
          const isFace   = i >= 4 && i <= 7
          const base = isBottom ? "#00fff0" : isFace ? "#00d9bb" : "rgba(0,217,187,0.65)"

          return (
            <div
              key={i}
              style={{
                color: base,
                filter: `brightness(${bright})`,
                transform: `translateX(${shift}px)`,
                transition: hover ? "none" : "transform 0.5s ease, filter 0.5s ease",
                willChange: "transform, filter",
              }}
            >
              {line}
            </div>
          )
        })}
      </pre>
    </div>
  )
}
