"use client"
import { useEffect, useState } from "react"

interface Props {
  lines: string[]
  speed?: number
  pauseBetween?: number
  className?: string
  prefix?: string
}

export default function TerminalText({
  lines,
  speed = 45,
  pauseBetween = 2200,
  className = "",
  prefix = "> ",
}: Props) {
  const [displayed, setDisplayed] = useState("")
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = lines[lineIdx]

    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1))
        setCharIdx((c) => c + 1)
      }, speed)
      return () => clearTimeout(t)
    }

    if (!deleting && charIdx === current.length) {
      const t = setTimeout(() => setDeleting(true), pauseBetween)
      return () => clearTimeout(t)
    }

    if (deleting && charIdx > 0) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1))
        setCharIdx((c) => c - 1)
      }, speed / 2)
      return () => clearTimeout(t)
    }

    if (deleting && charIdx === 0) {
      setDeleting(false)
      setLineIdx((i) => (i + 1) % lines.length)
    }
  }, [charIdx, deleting, lineIdx, lines, speed, pauseBetween])

  return (
    <span className={`font-mono ${className}`}>
      <span className="text-teal opacity-60">{prefix}</span>
      <span>{displayed}</span>
      <span className="animate-blink text-teal ml-0.5">▋</span>
    </span>
  )
}
