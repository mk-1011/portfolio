"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, X } from "lucide-react"
import { GithubIcon } from "@/components/ui/SocialIcons"
import SectionWrapper from "@/components/ui/SectionWrapper"
import { projects } from "@/lib/data"

function ProjectCard({ p, onClick }: { p: typeof projects[0]; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className="relative rounded-2xl border border-border bg-surface p-6 cursor-pointer overflow-hidden group"
      style={{ transformStyle: "preserve-3d", perspective: "800px" }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-500 group-hover:opacity-100 opacity-50"
        style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
      />
      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${p.color}10, transparent 60%)`,
        }}
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase"
              style={{ color: p.color }}>
              {p.subtitle}
            </span>
            <h3 className="font-display font-semibold text-text text-lg mt-1 group-hover:text-[var(--p-color)] transition-colors"
              style={{ "--p-color": p.color } as React.CSSProperties}>
              {p.title}
            </h3>
          </div>
          <span className="font-mono text-xs text-faint">{p.year}</span>
        </div>

        <p className="text-muted text-sm leading-relaxed line-clamp-3">{p.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {p.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2 py-0.5 rounded border border-border text-faint"
            >
              {t}
            </span>
          ))}
          {p.tags.length > 4 && (
            <span className="font-mono text-[11px] text-faint">+{p.tags.length - 4}</span>
          )}
        </div>

        <div className="flex gap-3 pt-1">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-muted hover:text-teal transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <GithubIcon size={13} /> GitHub
            </a>
          )}
          <button className="flex items-center gap-1.5 font-mono text-xs text-muted hover:text-teal transition-colors ml-auto">
            Details <ExternalLink size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function Modal({ p, onClose }: { p: typeof projects[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="relative w-full max-w-2xl rounded-2xl border border-border bg-surface p-8 glass max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-faint hover:text-text transition-colors p-1"
        >
          <X size={20} />
        </button>
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: p.color }}>
          {p.subtitle}
        </span>
        <h2 className="font-display font-bold text-2xl text-text mt-2 mb-4">{p.title}</h2>
        <p className="text-muted leading-relaxed mb-6">{p.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {p.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2.5 py-1 rounded border"
              style={{ color: p.color, borderColor: `${p.color}40`, background: `${p.color}10` }}
            >
              {t}
            </span>
          ))}
        </div>
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-teal border border-teal/40 px-4 py-2 rounded-md hover:bg-teal-glow transition-colors"
          >
            <GithubIcon size={15} /> View on GitHub
          </a>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null)

  return (
    <SectionWrapper id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-teal text-sm">04.</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">Projects</h2>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <ProjectCard p={p} onClick={() => setSelected(p)} />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <Modal p={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </SectionWrapper>
  )
}
