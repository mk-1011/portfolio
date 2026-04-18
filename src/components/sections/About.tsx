"use client"
import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import SectionWrapper from "@/components/ui/SectionWrapper"
import { personal, education, certifications } from "@/lib/data"

function Counter({ to, label, suffix = "" }: { to: number; label: string; suffix?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(to / 40)
    const t = setInterval(() => {
      start += step
      if (start >= to) { setVal(to); clearInterval(t) }
      else setVal(start)
    }, 30)
    return () => clearInterval(t)
  }, [inView, to])

  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span className="font-display font-bold text-3xl sm:text-4xl text-teal glow-teal">
        {val}{suffix}
      </span>
      <span className="font-mono text-xs text-faint tracking-wider uppercase text-center">{label}</span>
    </div>
  )
}

export default function About() {
  return (
    <SectionWrapper id="about" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-teal text-sm">01.</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">About Me</h2>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Bio */}
          <div className="space-y-5">
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              {personal.bio}
            </p>
            <p className="text-muted leading-relaxed">
              My work lives at the intersection of{" "}
              <span className="text-teal font-medium">intelligent systems</span>,{" "}
              <span className="text-mk-purple font-medium">backend architecture</span>, and{" "}
              <span className="text-mk-amber font-medium">graph-based knowledge</span>. I've worked
              on production agentic platforms managing multi-agent orchestration, built codebase
              intelligence services with Neo4j, and explored quantum optimization with IBM Qiskit.
            </p>
            <p className="text-muted leading-relaxed">
              When I'm not coding, you'll find me watching F1 races, deep in an anime arc, or
              plotting my next chess opening.
            </p>

            {/* Certifications */}
            <div className="pt-2 space-y-2">
              <p className="font-mono text-xs text-faint tracking-widest uppercase">Certifications</p>
              {certifications.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center gap-3 text-sm"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: c.color, boxShadow: `0 0 6px ${c.color}` }}
                  />
                  <span className="text-text">{c.name}</span>
                  <span className="text-faint">— {c.issuer}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats + Education */}
          <div className="space-y-8">
            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6 p-6 rounded-xl border border-border bg-surface/60 glass">
              <Counter to={3} label="Years Building" suffix="+" />
              <Counter to={4} label="Projects Shipped" />
              <Counter to={6} label="Tech Stacks" suffix="+" />
              <Counter to={834} label="CGPA (×100)" suffix="" />
            </div>

            {/* Education */}
            <div className="space-y-4">
              <p className="font-mono text-xs text-faint tracking-widest uppercase">Education</p>
              {education.map((ed) => (
                <motion.div
                  key={ed.degree}
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-xl border border-border hover:border-teal/30 bg-surface/40 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display font-semibold text-text text-sm">{ed.degree}</p>
                      <p className="text-teal text-sm mt-0.5">{ed.school}</p>
                      <p className="text-faint text-xs mt-1">{ed.location}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-mono text-xs text-muted">{ed.period}</p>
                      {ed.gpa && (
                        <p className="font-mono text-xs text-mk-amber mt-1">GPA: {ed.gpa}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
