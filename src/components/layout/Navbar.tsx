"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { personal } from "@/lib/data"

const NAV_LINKS = [
  { label: "About",      href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects",   href: "/#projects" },
  { label: "Skills",     href: "/#skills" },
  { label: "Interests",  href: "/interests" },
  { label: "Tools",      href: "/tools" },
  { label: "Contact",    href: "/#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass border-b border-border" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display font-bold text-xl group">
            <span className="text-teal glow-teal">{personal.initials}</span>
            <span className="text-muted group-hover:text-text transition-colors">.dev</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const active = href === pathname || (href !== "/" && pathname.startsWith(href.split("#")[0]))
              return (
                <li key={label}>
                  <Link
                    href={href}
                    className={`px-3 py-1.5 rounded-md text-sm font-mono transition-all duration-200 relative group ${
                      active ? "text-teal" : "text-muted hover:text-text"
                    }`}
                  >
                    <span className="opacity-40 text-teal text-[10px] mr-0.5">//</span>
                    {label}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 bg-teal-glow rounded-md border border-teal/20"
                      />
                    )}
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
            className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 rounded-md border border-teal text-teal text-sm font-mono hover:bg-teal-glow transition-all duration-200 hover:shadow-[0_0_16px_var(--color-teal-glow)]"
          >
            Resume
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-muted hover:text-text p-1"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 inset-x-0 z-40 glass border-b border-border px-6 py-4 flex flex-col gap-2 md:hidden"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="py-2 text-sm font-mono text-muted hover:text-teal transition-colors"
                onClick={() => setOpen(false)}
              >
                <span className="text-teal/40 mr-2">//</span>
                {label}
              </Link>
            ))}
            <a
              href="/ManasaKallam.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 py-2 text-sm font-mono text-teal border border-teal/30 rounded-md text-center"
              onClick={() => setOpen(false)}
            >
              Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
