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
                  border: `1px solid ${isActive ? color : "var(--color-border)"}`,
                  background: isActive ? `${color}15` : "transparent",
                  boxShadow: isActive ? `0 0 12px ${color}30` : "none",
                }}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Skill tags */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
            className="flex flex-wrap gap-3"
          >
            {list.map(({ name }, i) => {
              const color = CATEGORY_COLORS[active]
              return (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className="px-4 py-2 rounded-lg font-mono text-sm cursor-default select-none transition-shadow duration-200"
                  style={{
                    color,
                    border: `1px solid ${color}40`,
                    background: `${color}10`,
                    boxShadow: `0 0 0 0 ${color}`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 14px ${color}40`
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0 0 ${color}`
                  }}
                >
                  {name}
                </motion.span>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}
