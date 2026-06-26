"use client"
import { useState, useEffect, useRef } from "react"
import { Play, SkipForward, RotateCcw } from "lucide-react"

// Graph structure (positions in SVG viewBox 0-100)
const NODES = [
  { id: 0, x: 50, y: 12, label: "A" },
  { id: 1, x: 22, y: 35, label: "B" },
  { id: 2, x: 78, y: 35, label: "C" },
  { id: 3, x: 8,  y: 62, label: "D" },
  { id: 4, x: 38, y: 62, label: "E" },
  { id: 5, x: 62, y: 62, label: "F" },
  { id: 6, x: 92, y: 62, label: "G" },
  { id: 7, x: 22, y: 88, label: "H" },
  { id: 8, x: 50, y: 88, label: "I" },
]

const EDGES: [number, number][] = [
  [0, 1], [0, 2],
  [1, 3], [1, 4],
  [2, 5], [2, 6],
  [3, 7], [4, 7], [4, 8],
  [5, 8], [5, 6],
]

const ADJ: number[][] = NODES.map(() => [])
EDGES.forEach(([a, b]) => { ADJ[a].push(b); ADJ[b].push(a) })

function edgeKey(a: number, b: number) { return `${Math.min(a, b)}-${Math.max(a, b)}` }

type NodeState = "unvisited" | "frontier" | "visiting" | "visited"
interface Frame { nodeStates: NodeState[]; edgeSet: string[]; info: string; order: number[] }

const NODE_COLORS: Record<NodeState, string> = {
  unvisited: "#1e293b",
  frontier:  "#f59e0b",
  visiting:  "#7c3aed",
  visited:   "#00d9bb",
}

function bfsFrames(): Frame[] {
  const frames: Frame[] = []
  const ns: NodeState[] = new Array(NODES.length).fill("unvisited")
  const visited = new Set<number>()
  const edges = new Set<string>()
  const order: number[] = []
  const queue = [0]
  visited.add(0); ns[0] = "frontier"

  frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Start at A — queue: [A]`, order: [...order] })

  while (queue.length) {
    const u = queue.shift()!
    ns[u] = "visiting"
    frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Visit ${NODES[u].label}`, order: [...order] })
    for (const v of ADJ[u]) {
      if (!visited.has(v)) {
        visited.add(v); ns[v] = "frontier"
        edges.add(edgeKey(u, v))
        queue.push(v)
        frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Enqueue ${NODES[v].label} (from ${NODES[u].label})`, order: [...order] })
      }
    }
    ns[u] = "visited"; order.push(u)
    frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Done with ${NODES[u].label} — visited: ${order.map(i => NODES[i].label).join("→")}`, order: [...order] })
  }
  frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `BFS complete — order: ${order.map(i => NODES[i].label).join(" → ")}`, order: [...order] })
  return frames
}

function dfsFrames(): Frame[] {
  const frames: Frame[] = []
  const ns: NodeState[] = new Array(NODES.length).fill("unvisited")
  const visited = new Set<number>()
  const edges = new Set<string>()
  const order: number[] = []

  frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: "Start DFS from A", order: [...order] })

  function dfs(u: number, stack: string) {
    visited.add(u); ns[u] = "visiting"
    frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Enter ${NODES[u].label} — stack: ${stack}${NODES[u].label}`, order: [...order] })
    for (const v of ADJ[u]) {
      if (!visited.has(v)) {
        edges.add(edgeKey(u, v))
        frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Explore edge ${NODES[u].label}→${NODES[v].label}`, order: [...order] })
        dfs(v, stack + NODES[u].label + "→")
      }
    }
    ns[u] = "visited"; order.push(u)
    frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Backtrack from ${NODES[u].label}`, order: [...order] })
  }

  dfs(0, "")
  frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `DFS complete — order: ${order.map(i => NODES[i].label).join(" → ")}`, order: [...order] })
  return frames
}

// Dijkstra's shortest path
function dijkstraFrames(): Frame[] {
  const frames: Frame[] = []
  const INF = Infinity
  const dist = new Array(NODES.length).fill(INF)
  const prev = new Array(NODES.length).fill(-1)
  const ns: NodeState[] = new Array(NODES.length).fill("unvisited")
  const edges = new Set<string>()
  const order: number[] = []
  dist[0] = 0

  // Use simple set instead of priority queue for small graph
  const unvisited = new Set(NODES.map((_, i) => i))

  frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: "Dijkstra from A — dist=[0, ∞, ∞, ...]", order: [...order] })

  while (unvisited.size) {
    // Pick min dist unvisited
    let u = -1
    for (const v of unvisited) {
      if (u === -1 || dist[v] < dist[u]) u = v
    }
    if (dist[u] === INF) break
    unvisited.delete(u)
    ns[u] = "visiting"
    order.push(u)
    frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Process ${NODES[u].label} (dist=${dist[u]})`, order: [...order] })

    for (const v of ADJ[u]) {
      const nd = dist[u] + 1 // unit weights
      frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Check edge ${NODES[u].label}→${NODES[v].label}: ${dist[u]}+1=${nd} vs ${dist[v] === INF ? "∞" : dist[v]}`, order: [...order] })
      if (nd < dist[v]) {
        dist[v] = nd; prev[v] = u
        if (ns[v] === "unvisited") ns[v] = "frontier"
        edges.add(edgeKey(u, v))
        frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Update dist[${NODES[v].label}] = ${nd}`, order: [...order] })
      }
    }
    ns[u] = "visited"
    frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Done: dist[${NODES[u].label}]=${dist[u]}`, order: [...order] })
  }
  const distStr = dist.map((d, i) => `${NODES[i].label}:${d === INF ? "∞" : d}`).join(" ")
  frames.push({ nodeStates: [...ns], edgeSet: [...edges], info: `Dijkstra complete — ${distStr}`, order: [...order] })
  return frames
}

const ALGOS: { id: string; label: string; subtitle: string; fn: () => Frame[] }[] = [
  { id: "bfs",      label: "BFS",       subtitle: "Breadth-First",  fn: bfsFrames      },
  { id: "dfs",      label: "DFS",       subtitle: "Depth-First",    fn: dfsFrames      },
  { id: "dijkstra", label: "Dijkstra",  subtitle: "Shortest Path",  fn: dijkstraFrames },
]

export default function GraphViz() {
  const [algoId,  setAlgoId]  = useState("bfs")
  const [frames,  setFrames]  = useState<Frame[]>([])
  const [frame,   setFrame]   = useState(0)
  const [playing, setPlaying] = useState(false)
  const [delay,   setDelay]   = useState(700)
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  const algo = ALGOS.find(a => a.id === algoId) ?? ALGOS[0]
  const current = frames[frame] ?? {
    nodeStates: new Array(NODES.length).fill("unvisited" as NodeState),
    edgeSet: [],
    info: "Press Run to start",
    order: [],
  }

  function reset() {
    clearInterval(timerRef.current); setPlaying(false); setFrames([]); setFrame(0)
  }

  function run() {
    const f = algo.fn()
    setFrames(f); setFrame(0); setPlaying(true)
  }

  useEffect(() => {
    if (!playing || !frames.length) return
    timerRef.current = setInterval(() => {
      setFrame(f => {
        if (f >= frames.length - 1) { setPlaying(false); clearInterval(timerRef.current); return f }
        return f + 1
      })
    }, delay)
    return () => clearInterval(timerRef.current)
  }, [playing, frames, delay])

  const edgeSet = new Set(current.edgeSet)

  return (
    <div className="space-y-4">
      {/* Algo selector */}
      <div className="flex gap-2">
        {ALGOS.map(a => (
          <button key={a.id} onClick={() => { setAlgoId(a.id); reset() }}
            className="flex-1 py-1.5 rounded-lg border font-mono text-xs transition-all"
            style={{
              borderColor: algoId === a.id ? "var(--color-teal)"    : "var(--color-border)",
              color:        algoId === a.id ? "var(--color-teal)"    : "var(--color-muted)",
              background:   algoId === a.id ? "rgba(0,217,187,0.08)" : "transparent",
            }}
          >
            <span className="font-bold">{a.label}</span> <span className="opacity-50 text-[10px]">{a.subtitle}</span>
          </button>
        ))}
      </div>

      {/* Graph SVG */}
      <div className="rounded-xl border border-border bg-surface overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-full" style={{ height: 280 }}>
          {/* Edges */}
          {EDGES.map(([a, b]) => {
            const key  = edgeKey(a, b)
            const lit  = edgeSet.has(key)
            return (
              <line key={key}
                x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
                stroke={lit ? "#00d9bb" : "#334155"}
                strokeWidth={lit ? 0.9 : 0.5}
                strokeOpacity={lit ? 0.9 : 0.4}
              />
            )
          })}
          {/* Nodes */}
          {NODES.map((node, i) => {
            const state = current.nodeStates[i]
            const color = NODE_COLORS[state]
            const lit   = state !== "unvisited"
            return (
              <g key={i}>
                {lit && <circle cx={node.x} cy={node.y} r={7.5} fill={color} fillOpacity={0.15} />}
                <circle cx={node.x} cy={node.y} r={5}
                  fill={color}
                  style={{ filter: lit ? `drop-shadow(0 0 4px ${color})` : "none" }}
                />
                <text x={node.x} y={node.y + 0.8} textAnchor="middle" dominantBaseline="middle"
                  fill={lit ? "white" : "#94a3b8"} fontSize={3.5} fontFamily="monospace" fontWeight="bold">
                  {node.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Info */}
      <div className="p-3 rounded-lg bg-surface border border-border min-h-[52px]">
        <p className="font-mono text-xs text-teal leading-relaxed">{current.info}</p>
        <p className="font-mono text-[10px] text-faint mt-1">Step {frame} / {Math.max(frames.length - 1, 0)}</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 items-center">
        <button onClick={run}
          className="px-4 py-2 rounded-lg bg-teal text-bg font-mono text-xs font-bold">
          <Play size={12} className="inline mr-1" />{playing ? "Running…" : "Run"}
        </button>
        <button onClick={reset}
          className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all">
          <RotateCcw size={14} />
        </button>
        <button onClick={() => { if (!frames.length) return; setFrame(f => Math.min(f + 1, frames.length - 1)) }}
          className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all">
          <SkipForward size={14} />
        </button>
        <label className="flex items-center gap-2 font-mono text-[11px] text-faint">
          Speed
          <input type="range" min={100} max={2000} step={100} value={delay}
            onChange={e => setDelay(Number(e.target.value))}
            className="w-20 accent-teal" />
        </label>
      </div>

      {/* Node legend */}
      <div className="flex flex-wrap gap-3">
        {(Object.entries(NODE_COLORS) as [NodeState, string][]).map(([state, color]) => (
          <span key={state} className="flex items-center gap-1 font-mono text-[10px] text-faint capitalize">
            <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: color }} />
            {state}
          </span>
        ))}
      </div>
    </div>
  )
}
