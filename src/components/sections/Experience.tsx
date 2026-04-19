"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import SectionWrapper from "@/components/ui/SectionWrapper"
import { experience } from "@/lib/data"

export default function Experience() {
  const [expanded, setExpanded] = useState<string | null>(experience[0].id)

  return (
    <SectionWrapper id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-teal text-sm">02.</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">Experience</h2>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-border" />

          <div className="space-y-4">
            {experience.map((exp, i) => {
              const isOpen = expanded === exp.id
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Node */}
                  <div
                    className="absolute left-2 sm:left-4 top-5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300"
                    style={{
                      borderColor: exp.color,
                      background: isOpen ? exp.color : "var(--color-surface)",
                      boxShadow: isOpen ? `0 0 16px ${exp.color}` : "none",
                    }}
                  >
                    {isOpen && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0, 0.8] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-full h-full rounded-full"
                        style={{ background: exp.color }}
                      />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className="rounded-xl border transition-all duration-300 overflow-hidden cursor-pointer"
                    style={{
                      borderColor: isOpen ? `${exp.color}50` : "var(--color-border)",
                      background: isOpen ? `${exp.color}08` : "var(--color-surface)",
                    }}
                    onClick={() => setExpanded(isOpen ? null : exp.id)}
                  >
                    {/* Header row */}
                    <div className="p-5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display font-semibold text-text text-base sm:text-lg">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border"
                              style={{ color: exp.color, borderColor: exp.color, background: `${exp.color}15` }}>
                              CURRENT
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span style={{ color: exp.color }} className="font-medium">{exp.company}</span>
                          <span className="text-faint">·</span>
                          <span className="text-faint">{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <span className="font-mono text-xs text-muted">{exp.period}</span>
                      </div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="px-5 pb-5 space-y-4 border-t border-border/50">
                            <ul className="mt-4 space-y-2">
                              {exp.bullets.map((b, bi) => (
                                <li key={bi} className="flex gap-3 text-sm text-muted leading-relaxed">
                                  <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                                    style={{ background: exp.color }} />
                                  {b}
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-2 pt-1">
                              {exp.tags.map((t) => (
                                <span
                                  key={t}
                                  className="font-mono text-[11px] px-2 py-0.5 rounded border"
                                  style={{ color: exp.color, borderColor: `${exp.color}40`, background: `${exp.color}10` }}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
