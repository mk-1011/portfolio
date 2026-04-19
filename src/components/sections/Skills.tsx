"use client"
import { motion } from "framer-motion"
import SectionWrapper from "@/components/ui/SectionWrapper"
import { skills } from "@/lib/data"

const CATEGORY_COLORS: Record<string, string> = {
  Languages:           "#00d9bb",
  "AI / ML":           "#7c3aed",
  Frameworks:          "#22d3ee",
  "Databases & Cloud": "#f59e0b",
}

export default function Skills() {
  const categories = Object.keys(skills)

  return (
    <SectionWrapper id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-teal text-sm">03.</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">Skills</h2>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {categories.map((cat, ci) => {
            const color = CATEGORY_COLORS[cat]
            const list = skills[cat as keyof typeof skills]
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: ci * 0.1, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
                className="p-6 rounded-2xl border bg-surface/60 glass hover:border-opacity-60 transition-all duration-300"
                style={{ borderColor: `${color}25` }}
                whileHover={{ boxShadow: `0 0 24px ${color}15` } as never}
              >
                {/* Card header */}
                <div className="flex items-center gap-2 mb-5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: color, boxShadow: `0 0 10px ${color}` }}
                  />
                  <h3 className="font-mono text-sm font-bold tracking-wide" style={{ color }}>
                    {cat}
                  </h3>
                  <span className="ml-auto font-mono text-[10px] text-faint">
                    {list.length} skills
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {list.map(({ name }, i) => (
                    <motion.span
                      key={name}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.1 + i * 0.03 }}
                      whileHover={{ scale: 1.07, y: -2 }}
                      className="px-3 py-1.5 rounded-lg font-mono text-xs cursor-default select-none transition-shadow duration-200"
                      style={{
                        color,
                        border: `1px solid ${color}40`,
                        background: `${color}10`,
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 12px ${color}40`
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = "none"
                      }}
                    >
                      {name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
