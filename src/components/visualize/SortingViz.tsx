"use client"
import { useState, useEffect, useRef } from "react"
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react"

type BarState = "default" | "comparing" | "swapping" | "sorted" | "pivot" | "range"

interface Frame {
  values: number[]
  states: BarState[]
  info: string
}

const BAR_COLORS: Record<BarState, string> = {
  default:   "#1e293b",
  comparing: "#7c3aed",
  swapping:  "#ef4444",
  sorted:    "#00d9bb",
  pivot:     "#f59e0b",
  range:     "#1e40af",
}

const BAR_GLOW: Record<BarState, string | null> = {
  default:   null,
  comparing: "#7c3aed80",
  swapping:  "#ef444480",
  sorted:    "#00d9bb60",
  pivot:     "#f59e0b80",
  range:     null,
}

function makeStates(
  n: number,
  sorted: Set<number>,
  opts: { comparing?: number[]; swapping?: number[]; pivot?: number; range?: [number, number] } = {}
): BarState[] {
  const s: BarState[] = new Array(n).fill("default")
  sorted.forEach(i => { if (i >= 0 && i < n) s[i] = "sorted" })
  if (opts.range) {
    for (let i = opts.range[0]; i <= opts.range[1]; i++) {
      if (s[i] === "default") s[i] = "range"
    }
  }
  if (opts.pivot !== undefined && opts.pivot >= 0 && opts.pivot < n) s[opts.pivot] = "pivot"
  opts.comparing?.forEach(i => { if (i >= 0 && i < n) s[i] = "comparing" })
  opts.swapping?.forEach(i => { if (i >= 0 && i < n) s[i] = "swapping" })
  return s
}

// ── Sorting algorithms ────────────────────────────────────────────

function bubbleSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = []
  const a = [...arr]; const n = a.length; const sorted = new Set<number>()
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      frames.push({ values: [...a], states: makeStates(n, sorted, { comparing: [j, j + 1] }), info: `Comparing a[${j}]=${a[j]} and a[${j+1}]=${a[j+1]}` })
      if (a[j] > a[j + 1]) {
        frames.push({ values: [...a], states: makeStates(n, sorted, { swapping: [j, j + 1] }), info: `Swap ${a[j]} ↔ ${a[j+1]}` })
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        frames.push({ values: [...a], states: makeStates(n, sorted, { swapping: [j, j + 1] }), info: `Swapped` })
      }
    }
    sorted.add(n - i - 1)
  }
  sorted.add(0)
  frames.push({ values: [...a], states: new Array(n).fill("sorted" as BarState), info: "Sorted!" })
  return frames
}

function insertionSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = []
  const a = [...arr]; const n = a.length; const sorted = new Set<number>([0])
  frames.push({ values: [...a], states: makeStates(n, sorted), info: "a[0] is trivially sorted" })
  for (let i = 1; i < n; i++) {
    let j = i
    frames.push({ values: [...a], states: makeStates(n, sorted, { comparing: [j] }), info: `Insert a[${i}]=${a[i]} into sorted portion` })
    while (j > 0 && a[j - 1] > a[j]) {
      frames.push({ values: [...a], states: makeStates(n, sorted, { swapping: [j - 1, j] }), info: `${a[j-1]} > ${a[j]}, shift left` })
      ;[a[j - 1], a[j]] = [a[j], a[j - 1]]
      frames.push({ values: [...a], states: makeStates(n, sorted, { swapping: [j - 1, j] }), info: "Shifted" })
      j--
    }
    sorted.add(i)
    frames.push({ values: [...a], states: makeStates(n, sorted), info: `${a[j]} in position` })
  }
  frames.push({ values: [...a], states: new Array(n).fill("sorted" as BarState), info: "Sorted!" })
  return frames
}

function quickSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = []
  const a = [...arr]; const n = a.length; const sorted = new Set<number>()

  function partition(lo: number, hi: number): number {
    const pivot = a[hi]
    frames.push({ values: [...a], states: makeStates(n, sorted, { pivot: hi, range: [lo, hi] }), info: `Pivot = ${pivot} at index ${hi}` })
    let i = lo - 1
    for (let j = lo; j < hi; j++) {
      frames.push({ values: [...a], states: makeStates(n, sorted, { pivot: hi, comparing: [j], range: [lo, hi] }), info: `${a[j]} ≤ ${pivot}?` })
      if (a[j] <= pivot) {
        i++
        if (i !== j) {
          frames.push({ values: [...a], states: makeStates(n, sorted, { pivot: hi, swapping: [i, j], range: [lo, hi] }), info: `Swap ${a[i]} ↔ ${a[j]}` })
          ;[a[i], a[j]] = [a[j], a[i]]
          frames.push({ values: [...a], states: makeStates(n, sorted, { pivot: hi, swapping: [i, j], range: [lo, hi] }), info: "Swapped" })
        }
      }
    }
    ;[a[i + 1], a[hi]] = [a[hi], a[i + 1]]
    sorted.add(i + 1)
    frames.push({ values: [...a], states: makeStates(n, sorted, { range: [lo, hi] }), info: `Pivot placed at index ${i + 1}` })
    return i + 1
  }

  function qs(lo: number, hi: number) {
    if (lo >= hi) { if (lo === hi) sorted.add(lo); return }
    const p = partition(lo, hi)
    qs(lo, p - 1)
    qs(p + 1, hi)
  }

  qs(0, n - 1)
  frames.push({ values: [...a], states: new Array(n).fill("sorted" as BarState), info: "Sorted!" })
  return frames
}

function mergeSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = []
  const a = [...arr]; const n = a.length; const sorted = new Set<number>()

  function ms(lo: number, hi: number) {
    if (lo >= hi) return
    const mid = Math.floor((lo + hi) / 2)
    ms(lo, mid); ms(mid + 1, hi)

    frames.push({ values: [...a], states: makeStates(n, sorted, { range: [lo, hi], pivot: mid }), info: `Merging [${lo}..${mid}] + [${mid+1}..${hi}]` })
    const L = a.slice(lo, mid + 1); const R = a.slice(mid + 1, hi + 1)
    let i = 0, j = 0, k = lo
    while (i < L.length && j < R.length) {
      frames.push({ values: [...a], states: makeStates(n, sorted, { comparing: [lo + i, mid + 1 + j], range: [lo, hi] }), info: `${L[i]} vs ${R[j]}` })
      a[k++] = L[i] <= R[j] ? L[i++] : R[j++]
      frames.push({ values: [...a], states: makeStates(n, sorted, { range: [lo, hi] }), info: "Placed" })
    }
    while (i < L.length) { a[k++] = L[i++]; frames.push({ values: [...a], states: makeStates(n, sorted, { range: [lo, hi] }), info: "Copy remaining" }) }
    while (j < R.length) { a[k++] = R[j++]; frames.push({ values: [...a], states: makeStates(n, sorted, { range: [lo, hi] }), info: "Copy remaining" }) }
    for (let x = lo; x <= hi; x++) sorted.add(x)
    frames.push({ values: [...a], states: makeStates(n, new Set([...sorted])), info: `Segment [${lo}..${hi}] merged` })
  }

  ms(0, n - 1)
  frames.push({ values: [...a], states: new Array(n).fill("sorted" as BarState), info: "Sorted!" })
  return frames
}

// ── Component ─────────────────────────────────────────────────────

const ALGOS: { id: string; label: string; complexity: string; fn: (arr: number[]) => Frame[] }[] = [
  { id: "bubble",    label: "Bubble Sort",    complexity: "O(n²)",      fn: bubbleSortFrames    },
  { id: "quick",     label: "Quick Sort",     complexity: "O(n log n)", fn: quickSortFrames     },
  { id: "merge",     label: "Merge Sort",     complexity: "O(n log n)", fn: mergeSortFrames     },
  { id: "insertion", label: "Insertion Sort", complexity: "O(n²)",      fn: insertionSortFrames },
]

function makeArray(size: number) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10)
}

export default function SortingViz() {
  const [algoId,  setAlgoId]  = useState<string>("bubble")
  const [size,    setSize]    = useState(22)
  const [delay,   setDelay]   = useState(120)
  const [arr,     setArr]     = useState(() => makeArray(22))
  const [frames,  setFrames]  = useState<Frame[]>([])
  const [frame,   setFrame]   = useState(0)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  const algo = ALGOS.find(a => a.id === algoId) ?? ALGOS[0]
  const current = frames[frame] ?? { values: arr, states: new Array(arr.length).fill("default" as BarState), info: "Press Play to sort" }
  const maxVal = Math.max(...current.values, 1)

  function reset(newSize = size) {
    clearInterval(timerRef.current)
    setPlaying(false)
    const a = makeArray(newSize)
    setArr(a)
    setFrames([])
    setFrame(0)
  }

  function compute(a = arr) {
    const f = algo.fn(a)
    setFrames(f)
    setFrame(0)
    return f
  }

  function play() {
    let f = frames
    if (!f.length) f = compute()
    setPlaying(true)
  }

  function pause() {
    setPlaying(false)
    clearInterval(timerRef.current)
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

  // Reset when algo or size changes
  useEffect(() => { reset(size) }, [algoId])

  return (
    <div className="space-y-4">
      {/* Algo tabs */}
      <div className="flex flex-wrap gap-2">
        {ALGOS.map(a => (
          <button key={a.id} onClick={() => setAlgoId(a.id)}
            className="px-3 py-1.5 rounded-lg border font-mono text-xs transition-all"
            style={{
              borderColor: algoId === a.id ? "var(--color-teal)"    : "var(--color-border)",
              color:        algoId === a.id ? "var(--color-teal)"    : "var(--color-muted)",
              background:   algoId === a.id ? "rgba(0,217,187,0.1)" : "transparent",
            }}
          >
            {a.label} <span className="opacity-50">{a.complexity}</span>
          </button>
        ))}
      </div>

      {/* Bar chart */}
      <div className="h-52 bg-surface rounded-xl border border-border p-3 flex items-end gap-px overflow-hidden">
        {current.values.map((v, i) => {
          const state = current.states[i]
          const glow  = BAR_GLOW[state]
          return (
            <div
              key={i}
              className="flex-1 rounded-sm transition-all"
              style={{
                height: `${(v / maxVal) * 100}%`,
                background: BAR_COLORS[state],
                minWidth: 2,
                boxShadow: glow ? `0 0 6px ${glow}` : "none",
                transitionDuration: "80ms",
              }}
            />
          )
        })}
      </div>

      {/* Info row */}
      <div className="flex justify-between font-mono text-xs text-faint">
        <span>{current.info}</span>
        <span>{frame} / {Math.max(frames.length - 1, 0)}</span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => reset(size)}
          className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all" title="New array">
          <RotateCcw size={14} />
        </button>
        {playing
          ? <button onClick={pause}  className="p-2 rounded-lg bg-teal text-bg"><Pause   size={14} /></button>
          : <button onClick={play}   className="p-2 rounded-lg bg-teal text-bg"><Play    size={14} /></button>
        }
        <button onClick={() => { if (!frames.length) compute(); setFrame(f => Math.min(f + 1, frames.length - 1)) }}
          className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all" title="Step">
          <SkipForward size={14} />
        </button>

        <label className="flex items-center gap-2 font-mono text-[11px] text-faint">
          Speed
          <input type="range" min={20} max={500} value={delay}
            onChange={e => setDelay(Number(e.target.value))}
            className="w-20 accent-teal" />
        </label>

        <label className="flex items-center gap-2 font-mono text-[11px] text-faint">
          n={size}
          <input type="range" min={8} max={50} value={size}
            onChange={e => { setSize(Number(e.target.value)); reset(Number(e.target.value)) }}
            className="w-20 accent-teal" />
        </label>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {(Object.entries(BAR_COLORS) as [BarState, string][]).map(([state, color]) => (
          <span key={state} className="flex items-center gap-1 font-mono text-[10px] text-faint capitalize">
            <span className="w-2 h-2 rounded-sm inline-block" style={{ background: color }} />
            {state}
          </span>
        ))}
      </div>
    </div>
  )
}
