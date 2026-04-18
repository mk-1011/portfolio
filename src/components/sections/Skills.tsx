"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import SectionWrapper from "@/components/ui/SectionWrapper"
import { skills } from "@/lib/data"

const CATEGORY_COLORS: Record<string, string> = {
  Languages:         "#00d9bb",
  "AI / ML":         "#7c3aed",
  Frameworks:        "#22d3ee",
  "Databases & Cloud": "#f59e0b",
}

export default function Skills() {
  const categories = Object.keys(skills)
  const [active, setActive] = useState(categories[0])
  const list = skills[active as keyof typeof skills]

  return (
    <SectionWrapper id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-teal text-sm">03.</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">Skills</h2>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const color = CATEGORY_COLORS[cat]
            const isActive = cat === active
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative px-4 py-2 rounded-md font-mono text-sm transition-all duration-200"
                style={{
                  color: isActive ? color : "var(--color-muted)",
                  borderColor: isActive ? color : "var(--color-border)",
                  border: "1px solid",
                  background: isActive ? `${color}15` : "transparent",
                  boxShadow: isActive ? `0 0 12px ${color}30` : "none",
                }}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Skill bars */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {list.map(({ name, level }, i) => {
              const color = CATEGORY_COLORS[active]
              return (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="p-4 rounded-xl border border-border bg-surface/60 hover:border-opacity-60 transition-all duration-200 group"
                  style={{ "--c": color } as React.CSSProperties}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-sm text-text group-hover:text-[var(--c)] transition-colors">
                      {name}
                    </span>
                    <span className="font-mono text-xs text-faint">{level}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${level}%` }}
                      transition={{ duration: 1, delay: i * 0.05 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${color}, ${color}80)`,
                        boxShadow: `0 0 8px ${color}60`,
                      }}
                    />
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}
