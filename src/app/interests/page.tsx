"use client"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { useState } from "react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { interests } from "@/lib/data"

const ChessGame = dynamic(() => import("@/components/interests/ChessGame"), { ssr: false })
const SpellCaster = dynamic(() => import("@/components/interests/SpellCaster"), { ssr: false })
const Pup3D = dynamic(() => import("@/components/interests/Pup3D"), { ssr: false })
const Tree3D = dynamic(() => import("@/components/interests/Tree3D"), { ssr: false })

// ── Anime Characters ──────────────────────────────────────────────
// Drop your images into public/anime/ with these filenames.
const ANIME_CHARS = [
  { file: "naruto", name: "Naruto", anime: "Naruto" },
  { file: "gojo", name: "Gojo", anime: "JJK" },
  { file: "tanjiro", name: "Tanjiro", anime: "Demon Slayer" },
  { file: "frieren", name: "Frieren", anime: "Frieren" },
  { file: "levi", name: "Levi", anime: "AoT" },
]

function AnimeCharacters({ accent }: { accent: string }) {
  const [errors, setErrors] = useState<Set<string>>(new Set())

  return (
    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 w-full">
      {ANIME_CHARS.map((char) => {
        const failed = errors.has(char.file)
        return (
          <motion.div
            key={char.file}
            whileHover={{ scale: 1.06, y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative rounded-xl overflow-hidden border group cursor-pointer"
            style={{ borderColor: `${accent}30`, aspectRatio: "3/4" }}
          >
            {!failed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/anime/${char.file}.jpg`}
                alt={char.name}
                className="w-full h-full object-cover"
                onError={() => setErrors(prev => new Set([...prev, char.file]))}
              />
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-1"
                style={{ background: `${accent}10` }}
              >
                <span className="text-2xl">⛩</span>
                <span className="font-mono text-[9px]" style={{ color: accent }}>{char.name}</span>
              </div>
            )}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `linear-gradient(to top, #000000dd 0%, transparent 55%)` }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
              <p className="font-mono text-[11px] text-white font-bold drop-shadow">{char.name}</p>
              <p className="font-mono text-[9px] drop-shadow" style={{ color: accent }}>{char.anime}</p>
            </div>
          </motion.div>
        )
      })}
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
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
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
          <div className="lg:w-80 space-y-4 shrink-0">
            <p className="text-muted leading-relaxed">{data.description}</p>
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: `0 4px 20px ${data.accent}18` }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="p-4 rounded-lg border font-mono text-sm text-muted cursor-default"
              style={{ borderColor: `${data.accent}30`, background: `${data.accent}08` }}
            >
              <p className="text-xs mb-1 font-bold" style={{ color: data.accent }}>PLAY STYLE</p>
              {data.style}
            </motion.div>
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
  data: { title: string; emoji: string; accent: string; tagline: string; description: string;[key: string]: unknown }
  index: number
}) {
  const even = index % 2 === 0

  const renderVisual = () => {
    if (id === "anime") return <AnimeCharacters accent={data.accent} />
    if (id === "harrypotter") return <div className="w-full max-w-md"><SpellCaster /></div>
    if (id === "pets") return <Pup3D />
    if (id === "nature") return <Tree3D />
    return (
      <motion.div
        whileHover={{ scale: 1.04, y: -4, boxShadow: `0 12px 40px ${data.accent}25` }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="w-full max-w-sm h-48 rounded-2xl border flex items-center justify-center text-8xl cursor-default"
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
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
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
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                {(data.favorites as Array<{ title: string; genre: string }>).map((f) => (
                  <motion.div
                    key={f.title}
                    whileHover={{ scale: 1.03, y: -3, boxShadow: `0 8px 24px ${data.accent}20` }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    className="p-3 rounded-lg border"
                    style={{ borderColor: `${data.accent}30`, background: `${data.accent}08` }}
                  >
                    <p className="font-mono text-xs text-text font-medium">{f.title}</p>
                    <p className="font-mono text-[10px] mt-1" style={{ color: data.accent }}>{f.genre}</p>
                  </motion.div>
                ))}
              </div>
            )}

            {id === "harrypotter" && (
              <div className="pt-2">
                <p className="font-mono text-xs text-faint uppercase tracking-wider mb-3">
                  <span style={{ color: data.accent }}>⚡ House:</span> {(data as unknown as { house: string }).house}
                </p>
              </div>
            )}

            {id === "nature" && (
              <div className="flex flex-wrap gap-2 pt-2">
                {(data.loves as string[]).map((l) => (
                  <motion.span
                    key={l}
                    whileHover={{ scale: 1.06, y: -2, boxShadow: `0 4px 14px ${data.accent}30` }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="font-mono text-xs px-3 py-1 rounded-full border cursor-default"
                    style={{ color: data.accent, borderColor: `${data.accent}40`, background: `${data.accent}10` }}
                  >
                    {l}
                  </motion.span>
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
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-text">
              What Makes Me, {" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00d9bb, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Tools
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
