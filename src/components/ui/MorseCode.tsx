"use client"
import { useEffect, useState, useRef } from "react"
import { toMorse } from "@/lib/utils"

interface Props {
  text: string
  className?: string
  autoPlay?: boolean
  loop?: boolean
}

type Symbol = { char: string; active: boolean }

export default function MorseCode({ text, className = "", autoPlay = true, loop = true }: Props) {
  const morse = toMorse(text)
  const symbols: Symbol[] = morse.split("").map((c) => ({ char: c, active: false }))
  const [active, setActive] = useState<boolean[]>(symbols.map(() => false))
  const [idx, setIdx] = useState(-1)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const started = useRef(false)

  useEffect(() => {
    if (!autoPlay || started.current) return
    started.current = true

    let i = 0
    const step = () => {
      if (i >= symbols.length) {
        if (loop) {
          setTimeout(() => {
            setActive(symbols.map(() => false))
            setIdx(-1)
            i = 0
            step()
          }, 1200)
        }
        return
      }
      setIdx(i)
      setActive((prev) => prev.map((_, k) => k === i))
      const ch = symbols[i].char
      const delay = ch === "-" ? 140 : ch === "." ? 80 : ch === " " ? 180 : 300
      timerRef.current = setTimeout(() => {
        setActive((prev) => prev.map(() => false))
        setTimeout(() => { i++; step() }, 60)
      }, delay)
    }
    step()

    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`flex flex-wrap items-center gap-[2px] font-mono text-xs select-none ${className}`}>
      {symbols.map((s, i) => {
        if (s.char === " ") return <span key={i} className="w-2" />
        if (s.char === "/") return <span key={i} className="w-4 text-faint opacity-40">/</span>
        const isDash = s.char === "-"
        const isActive = active[i]
        return (
          <span
            key={i}
            style={{ transition: "all 0.08s ease" }}
            className={`
              inline-block rounded-full
              ${isDash ? "w-5 h-1.5" : "w-1.5 h-1.5"}
              ${isActive
                ? "bg-teal shadow-[0_0_8px_var(--color-teal)]"
                : i < idx ? "bg-teal/30" : "bg-border-bright"
              }
            `}
          />
        )
      })}
    </div>
  )
}
