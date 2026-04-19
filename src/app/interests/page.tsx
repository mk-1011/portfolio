"use client"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { interests } from "@/lib/data"

const ChessGame = dynamic(() => import("@/components/interests/ChessGame"), { ssr: false })
const F1Car3D = dynamic(() => import("@/components/interests/F1Car3D"), { ssr: false })

// ── Anime Characters ──────────────────────────────────────────────
const ANIME_CHARS = [
  { id: 85,     name: "Kakashi",  anime: "Naruto" },
  { id: 1357,   name: "Levi",    anime: "AoT" },
  { id: 185791, name: "Frieren", anime: "Frieren" },
  { id: 168441, name: "Anya",    anime: "Spy×Family" },
]

function AnimeCharacters({ accent }: { accent: string }) {
  const [images, setImages] = useState<Record<number, string>>({})

  useEffect(() => {
    ANIME_CHARS.forEach(async (char) => {
      try {
        const res = await fetch(`https://api.jikan.moe/v4/characters/${char.id}`)
        const data = await res.json()
        const url = data?.data?.images?.jpg?.image_url
        if (url) setImages(prev => ({ ...prev, [char.id]: url }))
      } catch { /* silently fallback to placeholder */ }
    })
  }, [])

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
      {ANIME_CHARS.map((char) => (
        <motion.div
          key={char.id}
          whileHover={{ scale: 1.06, y: -6 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative rounded-xl overflow-hidden border group cursor-pointer"
          style={{ borderColor: `${accent}35` }}
        >
          {images[char.id] ? (
            <Image
              src={images[char.id]}
              alt={char.name}
              width={140}
              height={188}
              className="w-full object-cover"
              style={{ aspectRatio: "3/4" }}
              unoptimized
            />
          ) : (
            <div
              className="w-full flex items-center justify-center text-5xl"
              style={{ aspectRatio: "3/4", background: `${accent}12` }}
            >
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >⛩</motion.span>
            </div>
          )}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: `linear-gradient(to top, ${accent}cc 0%, transparent 60%)` }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
            <p className="font-mono text-[11px] text-white font-bold drop-shadow">{char.name}</p>
            <p className="font-mono text-[9px] drop-shadow" style={{ color: accent }}>{char.anime}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ── Animated Dog ──────────────────────────────────────────────────
function AnimatedDog() {
  return (
    <div className="relative flex flex-col items-center justify-center h-48 select-none">
      {/* Dog body */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <span className="text-7xl">🐕</span>
        {/* wagging tail effect via shadow paw */}
        <motion.span
          className="absolute -right-3 top-6 text-2xl"
          animate={{ rotate: [-20, 20, -20] }}
          transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
        >🐾</motion.span>
      </motion.div>

      {/* Paw prints trail */}
      <div className="flex gap-4 mt-4">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="text-base"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
          >🐾</motion.span>
        ))}
      </div>

      <p className="font-mono text-xs text-faint mt-2 italic">always loyal 🤍</p>
    </div>
  )
}

// ── Nature Visual ─────────────────────────────────────────────────
function NatureVisual({ accent }: { accent: string }) {
  const emojis = ["🌿", "🌲", "🌄", "⭐", "🌧", "🏔"]
  return (
    <div
      className="relative w-full max-w-xs h-48 rounded-2xl overflow-hidden flex items-center justify-center"
      style={{ background: `radial-gradient(ellipse at center, ${accent}18, transparent 70%)`, border: `1px solid ${accent}25` }}
    >
      {emojis.map((e, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl"
          style={{
            left: `${15 + (i * 14)}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -8, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        >
          {e}
        </motion.span>
      ))}
      <span className="text-5xl z-10">🌿</span>
    </div>
  )
}

// ── Chess Section (full-width) ────────────────────────────────────
function ChessSection({ data }: { data: typeof interests.chess }) {
  return (
    <motion.section
      id="chess"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
      className="py-16 border-b border-border last:border-0"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{data.emoji}</span>
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl" style={{ color: data.accent }}>
              {data.title}
            </h2>
            <p className="font-mono text-xs text-faint italic mt-0.5">{data.tagline}</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="lg:w-80 space-y-4 flex-shrink-0">
            <p className="text-muted leading-relaxed">{data.description}</p>
            <div
              className="p-4 rounded-lg border font-mono text-sm text-muted"
              style={{ borderColor: `${data.accent}30`, background: `${data.accent}08` }}
            >
              <p className="text-xs mb-1 font-bold" style={{ color: data.accent }}>PLAY STYLE</p>
              {data.style}
            </div>
            <p className="font-mono text-xs text-faint">
              ♟ Drag pieces to move · You play as White · AI responds in ~0.5s
            </p>
          </div>
          <div className="flex-1 min-w-0">
            <ChessGame />
          </div>
        </div>
      </div>
    </motion.section>
  )
}

// ── Generic Section ───────────────────────────────────────────────
function InterestSection({
  id,
  data,
  index,
}: {
  id: string
  data: { title: string; emoji: string; accent: string; tagline: string; description: string; [key: string]: unknown }
  index: number
}) {
  const even = index % 2 === 0

  const renderVisual = () => {
    if (id === "f1") return (
      <div className="w-full max-w-md">
        <F1Car3D />
      </div>
    )
    if (id === "pets") return <AnimatedDog />
    if (id === "nature") return <NatureVisual accent={data.accent} />
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="w-full max-w-sm h-48 rounded-2xl border flex items-center justify-center text-8xl"
        style={{
          borderColor: `${data.accent}30`,
          background: `radial-gradient(ellipse at center, ${data.accent}15, transparent 70%)`,
        }}
      >
        {data.emoji}
      </motion.div>
    )
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
      className="py-16 border-b border-border last:border-0"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className={`flex flex-col ${even ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-start`}>
          {/* Text side */}
          <div className="flex-1 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{data.emoji}</span>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl" style={{ color: data.accent }}>
                  {data.title}
                </h2>
                <p className="font-mono text-xs text-faint italic mt-0.5">{data.tagline}</p>
              </div>
            </div>
            <p className="text-muted leading-relaxed max-w-lg">{data.description}</p>

            {id === "anime" && (
              <>
                <AnimeCharacters accent={data.accent} />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                  {(data.favorites as Array<{ title: string; genre: string }>).map((f) => (
                    <motion.div
                      key={f.title}
                      whileHover={{ scale: 1.03 }}
                      className="p-3 rounded-lg border"
                      style={{ borderColor: `${data.accent}30`, background: `${data.accent}08` }}
                    >
                      <p className="font-mono text-xs text-text font-medium">{f.title}</p>
                      <p className="font-mono text-[10px] mt-1" style={{ color: data.accent }}>{f.genre}</p>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {id === "f1" && (
              <ul className="space-y-2 pt-2">
                {(data.facts as string[]).map((f) => (
                  <li key={f} className="flex items-center gap-2 font-mono text-sm text-muted">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: data.accent }} />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {id === "pets" && (
              <div className="flex flex-wrap gap-4 pt-2">
                {(data.animals as string[]).map((a) => (
                  <motion.span
                    key={a}
                    whileHover={{ scale: 1.2 }}
                    className="text-3xl cursor-default"
                    title={a.split(" ").slice(1).join(" ")}
                  >
                    {a}
                  </motion.span>
                ))}
              </div>
            )}

            {id === "nature" && (
              <div className="flex flex-wrap gap-2 pt-2">
                {(data.loves as string[]).map((l) => (
                  <span
                    key={l}
                    className="font-mono text-xs px-3 py-1 rounded-full border"
                    style={{ color: data.accent, borderColor: `${data.accent}40`, background: `${data.accent}10` }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Visual side */}
          <div className="flex-1 flex justify-center items-start">
            {renderVisual()}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

// ── Page ──────────────────────────────────────────────────────────
export default function InterestsPage() {
  const entries = Object.entries(interests)

  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <div className="max-w-6xl mx-auto px-6 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-mk-amber" />
              <span className="font-mono text-mk-amber text-sm tracking-widest">BEYOND THE CODE</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text">
              What Makes Me,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #fb923c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Me.
              </span>
            </h1>
            <p className="text-muted text-base sm:text-lg max-w-2xl leading-relaxed">
              The engineer is only half the story. Here&apos;s the other half — the things that fill up
              the hours outside of terminals and pull requests.
            </p>
          </motion.div>
        </div>

        {/* Sections */}
        {entries.map(([id, data], i) =>
          id === "chess" ? (
            <ChessSection key={id} data={data as typeof interests.chess} />
          ) : (
            <InterestSection key={id} id={id} data={data} index={i} />
          )
        )}
      </main>
      <Footer />
    </>
  )
}
