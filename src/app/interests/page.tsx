"use client"
import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { interests } from "@/lib/data"

const ChessGame = dynamic(() => import("@/components/interests/ChessGame"), { ssr: false })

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

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="py-16 border-b border-border last:border-0"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className={`flex flex-col ${even ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-start`}>
          {/* Text side */}
          <div className="flex-1 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{data.emoji}</span>
              <div>
                <h2
                  className="font-display font-bold text-2xl sm:text-3xl"
                  style={{ color: data.accent }}
                >
                  {data.title}
                </h2>
                <p className="font-mono text-xs text-faint italic mt-0.5">{data.tagline}</p>
              </div>
            </div>
            <p className="text-muted leading-relaxed max-w-lg">{data.description}</p>

            {/* Extra content per section */}
            {id === "anime" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                {(data.favorites as Array<{ title: string; genre: string }>).map((f) => (
                  <div
                    key={f.title}
                    className="p-3 rounded-lg border"
                    style={{ borderColor: `${data.accent}30`, background: `${data.accent}08` }}
                  >
                    <p className="font-mono text-xs text-text font-medium">{f.title}</p>
                    <p className="font-mono text-[10px] mt-1" style={{ color: data.accent }}>{f.genre}</p>
                  </div>
                ))}
              </div>
            )}

            {id === "f1" && (
              <ul className="space-y-2 pt-2">
                {(data.facts as string[]).map((f) => (
                  <li key={f} className="flex items-center gap-2 font-mono text-sm text-muted">
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: data.accent }} />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {id === "cars" && (
              <div className="flex flex-wrap gap-2 pt-2">
                {(data.favorites as string[]).map((c) => (
                  <span
                    key={c}
                    className="font-mono text-xs px-3 py-1 rounded-full border"
                    style={{ color: data.accent, borderColor: `${data.accent}40`, background: `${data.accent}10` }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            )}

            {id === "pets" && (
              <div className="flex flex-wrap gap-4 pt-2">
                {(data.animals as string[]).map((a) => (
                  <span key={a} className="text-2xl" title={a.split(" ").slice(1).join(" ")}>
                    {a}
                  </span>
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

            {id === "chess" && (
              <div
                className="p-4 rounded-lg border font-mono text-sm text-muted"
                style={{ borderColor: `${data.accent}30`, background: `${data.accent}08` }}
              >
                <p className="text-xs mb-1" style={{ color: data.accent }}>PLAY STYLE</p>
                {data.style as string}
              </div>
            )}
          </div>

          {/* Visual / interactive side */}
          <div className="flex-1 flex justify-center">
            {id === "chess" ? (
              <ChessGame />
            ) : (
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
            )}
          </div>
        </div>
      </div>
    </motion.section>
  )
}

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
                className="glow-amber"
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
              The engineer is only half the story. Here's the other half — the things that fill up
              the hours outside of terminals and pull requests.
            </p>
          </motion.div>
        </div>

        {/* Sections */}
        {entries.map(([id, data], i) => (
          <InterestSection key={id} id={id} data={data} index={i} />
        ))}
      </main>
      <Footer />
    </>
  )
}
