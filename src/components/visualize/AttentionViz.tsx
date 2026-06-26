"use client"
import { useState } from "react"
import { motion } from "framer-motion"

// Three attention heads with distinct patterns
const HEADS = [
  {
    label: "Local",
    subtitle: "Adjacent tokens",
    weights: [
      [0.65, 0.25, 0.05, 0.02, 0.02, 0.01],
      [0.22, 0.52, 0.20, 0.04, 0.01, 0.01],
      [0.04, 0.22, 0.52, 0.16, 0.04, 0.02],
      [0.02, 0.04, 0.22, 0.52, 0.16, 0.04],
      [0.01, 0.02, 0.04, 0.20, 0.58, 0.15],
      [0.01, 0.01, 0.03, 0.05, 0.22, 0.68],
    ],
  },
  {
    label: "Syntactic",
    subtitle: "Grammatical roles",
    weights: [
      [0.08, 0.72, 0.05, 0.05, 0.05, 0.05],
      [0.10, 0.18, 0.42, 0.12, 0.08, 0.10],
      [0.05, 0.25, 0.22, 0.18, 0.12, 0.18],
      [0.05, 0.08, 0.10, 0.22, 0.18, 0.37],
      [0.06, 0.10, 0.08, 0.06, 0.12, 0.58],
      [0.05, 0.12, 0.18, 0.10, 0.08, 0.47],
    ],
  },
  {
    label: "Global",
    subtitle: "Long-range context",
    weights: [
      [0.12, 0.12, 0.14, 0.12, 0.18, 0.32],
      [0.18, 0.10, 0.12, 0.12, 0.14, 0.34],
      [0.14, 0.12, 0.10, 0.14, 0.16, 0.34],
      [0.12, 0.10, 0.14, 0.10, 0.18, 0.36],
      [0.15, 0.10, 0.12, 0.12, 0.12, 0.39],
      [0.22, 0.15, 0.12, 0.10, 0.10, 0.31],
    ],
  },
]

const TOKENS = ["The", "cat", "sat", "on", "the", "mat"]

function lerp(a: string, b: string, t: number) {
  // interpolate between two hex colors
  const parse = (h: string) => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)]
  const [r1,g1,b1] = parse(a); const [r2,g2,b2] = parse(b)
  return `rgb(${Math.round(r1+(r2-r1)*t)},${Math.round(g1+(g2-g1)*t)},${Math.round(b1+(b2-b1)*t)})`
}

export default function AttentionViz() {
  const [headIdx,    setHeadIdx]    = useState(0)
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)

  const head    = HEADS[headIdx]
  const weights = head.weights

  return (
    <div className="space-y-4">
      {/* Equation */}
      <div className="p-4 rounded-xl border border-border bg-surface text-center leading-relaxed">
        <span className="font-mono text-sm text-teal">Attention</span>
        <span className="font-mono text-sm text-muted">(Q,K,V) = </span>
        <span className="font-mono text-sm text-mk-purple">softmax</span>
        <span className="font-mono text-sm text-muted">(</span>
        <span className="font-mono text-sm text-mk-amber font-bold">QK</span>
        <sup className="font-mono text-xs text-mk-amber font-bold">T</sup>
        <span className="font-mono text-sm text-muted"> ÷ </span>
        <span className="font-mono text-sm text-mk-amber font-bold">√d</span>
        <sub className="font-mono text-xs text-mk-amber font-bold">k</sub>
        <span className="font-mono text-sm text-muted">)</span>
        <span className="font-mono text-sm text-muted"> · </span>
        <span className="font-mono text-sm text-teal font-bold">V</span>
        <p className="font-mono text-[10px] text-faint mt-1">Vaswani et al., "Attention Is All You Need" — NeurIPS 2017</p>
      </div>

      {/* Head selector */}
      <div className="flex gap-2">
        {HEADS.map((h, i) => (
          <button key={i} onClick={() => setHeadIdx(i)}
            className="flex-1 py-1.5 px-2 rounded-lg border font-mono text-xs transition-all"
            style={{
              borderColor: headIdx === i ? "var(--color-mk-purple)"    : "var(--color-border)",
              color:        headIdx === i ? "var(--color-mk-purple)"    : "var(--color-muted)",
              background:   headIdx === i ? "rgba(124,58,237,0.1)"     : "transparent",
            }}
          >
            <span className="font-bold">Head {i+1}</span>
            <span className="block text-[9px] opacity-60">{h.label}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-4 items-start overflow-x-auto">
        {/* Query tokens */}
        <div className="shrink-0">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider mb-2 text-center">Query (Q)</p>
          <div className="space-y-1">
            {TOKENS.map((tok, i) => (
              <motion.div key={i}
                onMouseEnter={() => setHoveredRow(i)}
                onMouseLeave={() => setHoveredRow(null)}
                whileHover={{ x: 3 }}
                className="px-3 py-1.5 rounded-lg border font-mono text-xs cursor-pointer transition-all w-24 text-center"
                style={{
                  borderColor: hoveredRow === i ? "var(--color-teal)"       : "var(--color-border)",
                  background:   hoveredRow === i ? "rgba(0,217,187,0.12)"   : "var(--color-surface)",
                  color:        hoveredRow === i ? "var(--color-teal)"       : "var(--color-text)",
                }}
              >
                {tok}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Heatmap */}
        <div className="flex-1 min-w-0">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider mb-2">Attention Weights</p>
          {/* Column headers */}
          <div className="flex gap-1 mb-1">
            {TOKENS.map((tok, j) => (
              <div key={j} className="flex-1 text-center font-mono text-[9px] text-faint">{tok}</div>
            ))}
          </div>
          {/* Grid */}
          {weights.map((row, i) => (
            <div key={i}
              className="flex gap-1 mb-1 cursor-pointer"
              onMouseEnter={() => setHoveredRow(i)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              {row.map((w, j) => {
                const isRow   = i === hoveredRow
                const intense = isRow ? w : hoveredRow === null ? w * 0.75 : w * 0.2
                const isMax   = isRow && j === row.indexOf(Math.max(...row))
                return (
                  <motion.div
                    key={j}
                    className="flex-1 rounded flex items-center justify-center"
                    style={{
                      aspectRatio: "1",
                      background: isMax
                        ? `rgba(0,217,187,${intense * 1.2})`
                        : `rgba(124,58,237,${intense * 1.4})`,
                      boxShadow: isMax && isRow ? "0 0 8px rgba(0,217,187,0.4)" : "none",
                    }}
                    title={`${TOKENS[i]} → ${TOKENS[j]}: ${(w*100).toFixed(0)}%`}
                    animate={{ scale: isMax && isRow ? 1.05 : 1 }}
                  >
                    <span className="font-mono text-[8px]" style={{ color: intense > 0.3 ? "white" : "rgba(255,255,255,0.3)" }}>
                      {(w * 100).toFixed(0)}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Key tokens */}
        <div className="shrink-0">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider mb-2 text-center">Key (K)</p>
          <div className="space-y-1">
            {TOKENS.map((tok, j) => {
              const w = hoveredRow !== null ? weights[hoveredRow][j] : 0
              return (
                <div key={j}
                  className="px-3 py-1.5 rounded-lg border font-mono text-xs transition-all w-24 text-center"
                  style={{
                    borderColor: w > 0.15 ? `rgba(124,58,237,${w * 2})` : "var(--color-border)",
                    background:  w > 0.05 ? `rgba(124,58,237,${w * 0.5})` : "var(--color-surface)",
                    color:       w > 0.2  ? "white" : "var(--color-muted)",
                  }}
                >
                  {tok}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-lg border border-border bg-surface">
          <p className="font-mono text-[10px] text-mk-amber font-bold mb-1">QUERY (Q)</p>
          <p className="font-mono text-[9px] text-faint">What am I looking for?</p>
        </div>
        <div className="p-3 rounded-lg border border-border bg-surface">
          <p className="font-mono text-[10px] text-mk-purple font-bold mb-1">KEY (K)</p>
          <p className="font-mono text-[9px] text-faint">What do I contain?</p>
        </div>
        <div className="p-3 rounded-lg border border-border bg-surface">
          <p className="font-mono text-[10px] text-teal font-bold mb-1">VALUE (V)</p>
          <p className="font-mono text-[9px] text-faint">What do I return?</p>
        </div>
      </div>

      <p className="font-mono text-[10px] text-faint text-center">
        Hover a token to see where it attends · Switch heads to explore different relationship patterns
      </p>
    </div>
  )
}
