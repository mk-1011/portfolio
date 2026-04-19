"use client"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

export default function ScrollToHash() {
  const pathname = usePathname()

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    // Give the page time to render before scrolling
    const id = hash.replace("#", "")
    const attempt = (tries: number) => {
      const el = document.getElementById(id)
      if (el) {
        // Account for floating navbar height
        const navH = 80
        const top = el.getBoundingClientRect().top + window.scrollY - navH
        window.scrollTo({ top, behavior: "smooth" })
      } else if (tries > 0) {
        setTimeout(() => attempt(tries - 1), 120)
      }
    }
    setTimeout(() => attempt(6), 200)
  }, [pathname])

  return null
}
