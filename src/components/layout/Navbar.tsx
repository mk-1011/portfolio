"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { personal } from "@/lib/data"

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  // { label: "Interests",  href: "/interests" },
  // { label: "Tools",      href: "/tools" },
  { label: "Contact", href: "/#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* Floating pill navbar */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl px-1"
      >
        <nav
          className="flex items-center justify-between px-5 h-14 rounded-2xl transition-all duration-500"
          style={{
            background: "rgba(7, 6, 12, 0.82)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: scrolled
              ? "1px solid rgba(232,232,232,0.25)"
              : "1px solid rgba(255,255,255,0.06)",
            boxShadow: scrolled
              ? "0 0 30px rgba(232,232,232,0.08), 0 8px 32px rgba(0,0,0,0.4)"
              : "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          {/* Logo */}
          <Link href="/" className="font-display font-bold text-lg shrink-0">
            <span className="text-teal glow-teal">{personal.initials}</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map(({ label, href }) => {
              const isHashLink = href.includes("#")
              const active = !isHashLink && (href === pathname || (href !== "/" && pathname.startsWith(href)))
              return (
                <li key={label}>
                  <Link
                    href={href}
                    className={`relative px-3 py-1.5 rounded-lg text-[13px] font-mono transition-all duration-200 inline-block ${active ? "text-teal" : "text-muted hover:text-text hover:bg-white/5"
                      }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg"
                        style={{ background: "rgba(232,232,232,0.1)", border: "1px solid rgba(232,232,232,0.2)" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Resume CTA */}
          <a
            href="/ManasaKallam.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-[13px] font-mono font-medium shrink-0 transition-all duration-200"
            style={{
              color: "var(--color-teal)",
              border: "1px solid rgba(232,232,232,0.35)",
              background: "transparent",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(232,232,232,0.1)" }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent" }}
          >
            Resume ↗
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-muted hover:text-teal p-1 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile menu — drops below the pill */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(7,6,12,0.95)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(232,232,232,0.15)",
              }}
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className="py-2 px-3 rounded-lg text-sm font-mono text-muted hover:text-teal hover:bg-teal-glow transition-all"
                    onClick={() => setOpen(false)}
                  >
                    <span className="text-teal/40 mr-2 text-xs">//</span>
                    {label}
                  </Link>
                ))}
                <a
                  href="/ManasaKallam.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 py-2 text-sm font-mono text-teal border border-teal/30 rounded-lg text-center"
                  onClick={() => setOpen(false)}
                >
                  Resume ↗
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
