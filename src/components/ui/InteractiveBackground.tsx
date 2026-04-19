"use client"
import { useEffect, useRef } from "react"

export default function InteractiveBackground() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf: number
    let tx = 50, ty = 50
    let cx = 50, cy = 50

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth)  * 100
      ty = (e.clientY / window.innerHeight) * 100
    }

    function tick() {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      el!.style.background =
        `radial-gradient(ellipse 70vw 70vh at ${cx}% ${cy}%, rgba(0,217,187,0.038) 0%, transparent 68%)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener("mousemove", onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden
    />
  )
}
