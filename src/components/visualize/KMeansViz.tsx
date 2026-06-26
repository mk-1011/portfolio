"use client"
import { useState, useRef } from "react"
import { motion } from "framer-motion"

const K = 3
const W = 400
const H = 300
const COLORS = ["#00d9bb", "#7c3aed", "#f59e0b"]

interface Point { x: number; y: number; cluster: number }
interface Centroid { x: number; y: number }

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function assign(pts: Point[], cents: Centroid[]): Point[] {
  return pts.map(p => ({
    ...p,
    cluster: cents.reduce((best, c, i) => dist(p, c) < dist(p, cents[best]) ? i : best, 0),
  }))
}

function recalc(pts: Point[]): Centroid[] {
  return Array.from({ length: K }, (_, k) => {
    const cl = pts.filter(p => p.cluster === k)
    if (!cl.length) return { x: Math.random() * W, y: Math.random() * H }
    return { x: cl.reduce((s, p) => s + p.x, 0) / cl.length, y: cl.reduce((s, p) => s + p.y, 0) / cl.length }
  })
}

function generateClusters(): Point[] {
  const pts: Point[] = []
  const centers = [
    { x: 0.2 + Math.random() * 0.2, y: 0.2 + Math.random() * 0.3 },
    { x: 0.5 + Math.random() * 0.2, y: 0.5 + Math.random() * 0.3 },
    { x: 0.7 + Math.random() * 0.2, y: 0.1 + Math.random() * 0.3 },
  ]
  for (const c of centers) {
    const n = 12 + Math.floor(Math.random() * 10)
    for (let i = 0; i < n; i++) {
      pts.push({
        x: Math.max(10, Math.min(W - 10, (c.x + (Math.random() - 0.5) * 0.22) * W)),
        y: Math.max(10, Math.min(H - 10, (c.y + (Math.random() - 0.5) * 0.22) * H)),
        cluster: 0,
      })
    }
  }
  return pts
}

export default function KMeansViz() {
  const svgRef   = useRef<SVGSVGElement>(null)
  const [points,    setPoints]    = useState<Point[]>([])
  const [centroids, setCentroids] = useState<Centroid[]>([])
  const [iter,      setIter]      = useState(0)
  const [converged, setConverged] = useState(false)
  const [info,      setInfo]      = useState("Click canvas to add points, or use Generate")

  function addPoint(e: React.MouseEvent<SVGSVGElement>) {
    const rect = svgRef.current!.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width)  * W
    const y = ((e.clientY - rect.top)  / rect.height) * H
    const newPts = [...points, { x, y, cluster: 0 }]
    setPoints(newPts); setCentroids([]); setIter(0); setConverged(false)
    setInfo(`${newPts.length} point${newPts.length === 1 ? "" : "s"}${newPts.length >= K ? " — click Init Centroids" : ` — add ${K - newPts.length} more`}`)
  }

  function generate() {
    const pts = generateClusters()
    setPoints(pts); setCentroids([]); setIter(0); setConverged(false)
    setInfo(`Generated ${pts.length} points — click Init Centroids`)
  }

  function initCentroids(pts = points) {
    if (pts.length < K) { setInfo("Add more points first"); return }
    // K-means++ style: spread out initial centroids
    const cents: Centroid[] = [{ x: pts[Math.floor(Math.random() * pts.length)].x, y: pts[Math.floor(Math.random() * pts.length)].y }]
    while (cents.length < K) {
      const dists = pts.map(p => Math.min(...cents.map(c => dist(p, c))))
      const total = dists.reduce((a, b) => a + b, 0)
      let r = Math.random() * total
      for (let i = 0; i < pts.length; i++) {
        r -= dists[i]
        if (r <= 0) { cents.push({ x: pts[i].x, y: pts[i].y }); break }
      }
      if (cents.length < K) cents.push(cents[cents.length - 1]) // safety fallback
    }
    const assigned = assign(pts, cents)
    setPoints(assigned); setCentroids(cents); setIter(0); setConverged(false)
    setInfo(`Initialized ${K} centroids — click Step to run`)
  }

  function step() {
    if (!centroids.length) { initCentroids(); return }
    const newCents = recalc(points)
    const moved    = newCents.some((c, i) => dist(c, centroids[i]) > 0.5)
    const assigned = assign(points, newCents)
    setPoints(assigned); setCentroids(newCents)
    const newIter = iter + 1; setIter(newIter)
    if (!moved) {
      setConverged(true)
      setInfo(`Converged after ${newIter} iteration${newIter === 1 ? "" : "s"} ✓`)
    } else {
      setInfo(`Iteration ${newIter}: centroids moved, reassigning…`)
    }
  }

  function autoRun() {
    if (!centroids.length) initCentroids()
    // Run up to 20 steps
    let pts = [...points]; let cents = centroids.length ? [...centroids] : []
    if (!cents.length) {
      cents = recalc(assign(pts, Array.from({ length: K }, () => ({ x: Math.random() * W, y: Math.random() * H }))))
    }
    let i = 0
    const run = () => {
      const nc = recalc(assign(pts, cents))
      const moved = nc.some((c, ci) => dist(c, cents[ci]) > 0.5)
      cents = nc; pts = assign(pts, cents); i++
      setPoints([...pts]); setCentroids([...cents]); setIter(i)
      if (!moved || i >= 20) { setConverged(!moved); setInfo(`Converged in ${i} iteration${i===1?"":"s"} ✓`); return }
      setInfo(`Iteration ${i}…`)
      setTimeout(run, 350)
    }
    run()
  }

  function reset() {
    setPoints([]); setCentroids([]); setIter(0); setConverged(false)
    setInfo("Click canvas to add points, or use Generate")
  }

  return (
    <div className="space-y-4">
      {/* Canvas */}
      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full cursor-crosshair"
          style={{ height: 260 }}
          onClick={addPoint}
        >
          {/* Grid */}
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <line x1={(i+1)*W/8} y1={0} x2={(i+1)*W/8} y2={H} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
              <line x1={0} y1={(i+1)*H/8} x2={W} y2={(i+1)*H/8} stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
            </g>
          ))}

          {/* Connection lines from centroid to points */}
          {centroids.map((c, k) =>
            points.filter(p => p.cluster === k).map((p, j) => (
              <line key={j}
                x1={c.x} y1={c.y} x2={p.x} y2={p.y}
                stroke={COLORS[k]} strokeOpacity={0.08} strokeWidth={0.8}
              />
            ))
          )}

          {/* Points */}
          {points.map((p, i) => (
            <motion.circle
              key={i}
              cx={p.x} cy={p.y} r={4.5}
              fill={COLORS[p.cluster]}
              fillOpacity={0.85}
              animate={{ cx: p.x, cy: p.y }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          ))}

          {/* Centroids */}
          {centroids.map((c, k) => (
            <motion.g key={k} animate={{ cx: c.x, cy: c.y }}>
              {/* Outer ring */}
              <motion.circle
                cx={c.x} cy={c.y} r={14}
                fill="none"
                stroke={COLORS[k]} strokeWidth={1} strokeOpacity={0.25}
                animate={{ cx: c.x, cy: c.y }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
              {/* Diamond */}
              <motion.path
                d={`M ${c.x} ${c.y-9} L ${c.x+7} ${c.y} L ${c.x} ${c.y+9} L ${c.x-7} ${c.y} Z`}
                fill={COLORS[k]}
                stroke="white" strokeWidth={1.5}
                animate={{ d: `M ${c.x} ${c.y-9} L ${c.x+7} ${c.y} L ${c.x} ${c.y+9} L ${c.x-7} ${c.y} Z` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Info */}
      <p className="font-mono text-xs text-faint">{info}</p>

      {/* Controls */}
      <div className="flex flex-wrap gap-2">
        <button onClick={generate}
          className="px-3 py-2 rounded-lg border border-border font-mono text-xs text-muted hover:text-teal hover:border-teal/40 transition-all">
          Generate
        </button>
        <button onClick={() => initCentroids()} disabled={points.length < K}
          className="px-3 py-2 rounded-lg border font-mono text-xs transition-all disabled:opacity-30"
          style={{ borderColor: "var(--color-mk-purple)", color: "var(--color-mk-purple)" }}>
          Init Centroids
        </button>
        <button onClick={step} disabled={converged}
          className="px-3 py-2 rounded-lg border font-mono text-xs transition-all disabled:opacity-30"
          style={{ borderColor: "var(--color-teal)", color: "var(--color-teal)" }}>
          Step →
        </button>
        <button onClick={autoRun} disabled={converged || points.length < K}
          className="px-3 py-2 rounded-lg bg-teal text-bg font-mono text-xs font-bold disabled:opacity-30">
          Auto Run
        </button>
        <button onClick={reset}
          className="px-3 py-2 rounded-lg border border-border font-mono text-xs text-muted hover:text-teal hover:border-teal/40 transition-all">
          Reset
        </button>
        {iter > 0 && (
          <span className="font-mono text-xs self-center" style={{ color: converged ? "var(--color-teal)" : "var(--color-muted)" }}>
            iter {iter} {converged ? "✓" : ""}
          </span>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {COLORS.map((c, i) => (
          <span key={i} className="flex items-center gap-1.5 font-mono text-[10px] text-faint">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: c }} /> Cluster {i+1}
          </span>
        ))}
        <span className="flex items-center gap-2 font-mono text-[10px] text-faint">
          <span className="inline-block w-3 h-3 rotate-45 border border-white/60 bg-transparent" /> Centroid ◆
        </span>
      </div>

      <p className="font-mono text-[10px] text-faint">
        Algorithm: Assign each point to nearest centroid → recompute centroids → repeat until convergence
      </p>
    </div>
  )
}
