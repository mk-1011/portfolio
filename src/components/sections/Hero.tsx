"use client"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowDown, Download } from "lucide-react"
import MorseCode from "@/components/ui/MorseCode"
import AsciiArt from "@/components/ui/AsciiArt"
import TerminalText from "@/components/ui/TerminalText"
import { personal } from "@/lib/data"

const NeuralGraph = dynamic(() => import("@/components/ui/NeuralGraph"), { ssr: false })

const LETTER_VARIANTS = {
  hidden: { opacity: 0, y: 60, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
  }),
}

function AnimatedName({ name }: { name: string }) {
  const words = name.split(" ")
  let globalIdx = 0
  return (
    <h1
      className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-tight"
      style={{ perspective: "800px" }}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((ch) => {
            const i = globalIdx++
            return (
              <motion.span
                key={i}
                custom={i}
                variants={LETTER_VARIANTS}
                initial="hidden"
                animate="visible"
                className="inline-block"
                style={{
                  background: "linear-gradient(135deg, #e2e8f0 30%, #00d9bb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {ch}
              </motion.span>
            )
          })}
          {wi < words.length - 1 && <span className="inline-block w-4 sm:w-6" />}
        </span>
      ))}
    </h1>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* 3D background */}
      <NeuralGraph />

      {/* Radial gradient center glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,217,187,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-10 bg-teal" />
            <span className="font-mono text-teal text-sm tracking-widest">HELLO WORLD</span>
          </motion.div>

          <AnimatedName name={personal.name} />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="space-y-3"
          >
            <MorseCode text={personal.name} className="opacity-50" />
            <TerminalText
              lines={personal.taglines}
              className="text-muted text-base sm:text-lg"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="text-muted text-sm sm:text-base max-w-md leading-relaxed"
          >
            I build systems that think — from multi-agent orchestration to semantic graph intelligence.
            Currently pushing boundaries at{" "}
            <span className="text-teal font-medium">University of Florida</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <Link
              href="/#projects"
              className="px-6 py-2.5 rounded-md bg-teal text-bg font-mono text-sm font-bold hover:shadow-[0_0_24px_var(--color-teal-dim)] transition-all duration-300 hover:scale-105"
            >
              View My Work
            </Link>
            <a
              href="/ManasaKallam.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-md border border-teal/40 text-teal font-mono text-sm hover:bg-teal-glow transition-all duration-300 flex items-center gap-2"
            >
              <Download size={14} />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Right: ASCII art */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Glow behind ascii */}
            <div
              className="absolute inset-0 blur-3xl opacity-20 rounded-full"
              style={{ background: "radial-gradient(circle, var(--color-teal), transparent)" }}
            />
            <AsciiArt />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-faint"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
