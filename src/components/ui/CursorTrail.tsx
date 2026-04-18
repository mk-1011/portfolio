"use client"
import { useEffect, useRef } from "react"

export default function CursorTrail() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailsRef = useRef<HTMLDivElement[]>([])
  const mouse = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const TRAIL_COUNT = 8
    const trails: HTMLDivElement[] = []

    for (let i = 0; i < TRAIL_COUNT; i++) {
      const el = document.createElement("div")
      el.className = "cursor-trail"
      el.style.opacity = String(0.4 - i * 0.05)
      el.style.width = el.style.height = `${4 - i * 0.3}px`
      document.body.appendChild(el)
      trails.push(el)
    }
    trailsRef.current = trails

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top = `${e.clientY}px`
      }
    }

    const onDown = () => {
      if (dotRef.current) { dotRef.current.style.width = "14px"; dotRef.current.style.height = "14px" }
    }
    const onUp = () => {
      if (dotRef.current) { dotRef.current.style.width = "8px"; dotRef.current.style.height = "8px" }
    }

    let trailPositions = Array(TRAIL_COUNT).fill({ x: 0, y: 0 })
    let rafId: number

    const animate = () => {
      ring.current.x = ring.current.x + (mouse.current.x - ring.current.x) * 0.15
      ring.current.y = ring.current.y + (mouse.current.y - ring.current.y) * 0.15

      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`
        ringRef.current.style.top = `${ring.current.y}px`
      }

      trailPositions = trailPositions.map((pos, i) => {
        const target = i === 0 ? mouse.current : trailPositions[i - 1]
        const nx = pos.x + (target.x - pos.x) * (0.35 - i * 0.03)
        const ny = pos.y + (target.y - pos.y) * (0.35 - i * 0.03)
        if (trails[i]) {
          trails[i].style.left = `${nx}px`
          trails[i].style.top = `${ny}px`
        }
        return { x: nx, y: ny }
      })

      rafId = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mousedown", onDown)
    window.addEventListener("mouseup", onUp)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
      trails.forEach((t) => t.remove())
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
