"use client"
import { useState, useEffect, useRef } from "react"
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react"

type DPMode = "fibonacci" | "lcs" | "knapsack"

// ─── Fibonacci frames ─────────────────────────────────────────────
interface FibFrame { dp: (number|null)[]; active: number; using: number[]; info: string }

function buildFib(n: number): FibFrame[] {
  const frames: FibFrame[] = []
  const dp: (number|null)[] = new Array(n + 1).fill(null)
  const push = (a: number, u: number[], info: string) => frames.push({ dp: [...dp], active: a, using: [...u], info })

  push(-1, [], `Computing F(${n}) bottom-up — build from base cases`)
  dp[0] = 0; push(0, [], "Base: F(0) = 0")
  if (n >= 1) { dp[1] = 1; push(1, [], "Base: F(1) = 1") }
  for (let i = 2; i <= n; i++) {
    push(i, [i-1, i-2], `F(${i}) = F(${i-1}) + F(${i-2}) = ${dp[i-1]} + ${dp[i-2]}`)
    dp[i] = dp[i-1]! + dp[i-2]!
    push(i, [], `F(${i}) = ${dp[i]} ✓`)
  }
  push(-1, [], `Done! F(${n}) = ${dp[n]}`)
  return frames
}

// ─── LCS frames ───────────────────────────────────────────────────
interface LCSFrame {
  dp: number[][]; active: [number,number]; refs: [number,number][]
  path: [number,number][]; info: string; lcs?: string
}

function buildLCS(s1: string, s2: string): LCSFrame[] {
  const frames: LCSFrame[] = []
  const m = s1.length, n = s2.length
  const dp: number[][] = Array.from({length: m+1}, () => new Array(n+1).fill(0))
  const push = (ai:number, aj:number, refs:[number,number][], path:[number,number][], info:string, lcs?:string) =>
    frames.push({ dp: dp.map(r=>[...r]), active:[ai,aj], refs, path, info, lcs })

  push(-1,-1,[],[], `LCS("${s1}", "${s2}") — filling ${m+1}×${n+1} table`)
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const match = s1[i-1] === s2[j-1]
      if (match) {
        push(i, j, [[i-1,j-1]], [], `'${s1[i-1]}' == '${s2[j-1]}' → dp[${i}][${j}] = dp[${i-1}][${j-1}]+1 = ${dp[i-1][j-1]+1}`)
        dp[i][j] = dp[i-1][j-1] + 1
      } else {
        push(i, j, [[i-1,j],[i,j-1]], [], `'${s1[i-1]}' ≠ '${s2[j-1]}' → max(${dp[i-1][j]}, ${dp[i][j-1]}) = ${Math.max(dp[i-1][j],dp[i][j-1])}`)
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1])
      }
      push(i, j, [], [], `dp[${i}][${j}] = ${dp[i][j]}`)
    }
  }
  // Traceback
  const path: [number,number][] = []
  let i = m, j = n; let lcs = ""
  while (i > 0 && j > 0) {
    if (s1[i-1] === s2[j-1]) { lcs = s1[i-1] + lcs; path.push([i,j]); i--; j-- }
    else if (dp[i-1][j] >= dp[i][j-1]) i--
    else j--
  }
  push(-1,-1,[], path, `LCS = "${lcs}" (length ${dp[m][n]})`, lcs)
  return frames
}

// ─── Knapsack frames ──────────────────────────────────────────────
interface KsItem { name:string; weight:number; value:number }
interface KsFrame { dp:number[][]; active:[number,number]; selected:boolean[]; info:string }

const KS_ITEMS: KsItem[] = [
  {name:"A", weight:2, value:3},
  {name:"B", weight:3, value:4},
  {name:"C", weight:4, value:5},
  {name:"D", weight:5, value:7},
]

function buildKnapsack(items: KsItem[], W: number): KsFrame[] {
  const frames: KsFrame[] = []
  const n = items.length
  const dp: number[][] = Array.from({length:n+1}, ()=>new Array(W+1).fill(0))
  const push = (ai:number, aw:number, sel:boolean[], info:string) =>
    frames.push({ dp: dp.map(r=>[...r]), active:[ai,aw], selected:[...sel], info })

  push(-1,-1,[], `${n} items, capacity = ${W}`)
  for (let i = 1; i <= n; i++) {
    const it = items[i-1]
    for (let w = 0; w <= W; w++) {
      if (it.weight <= w) {
        const take = dp[i-1][w-it.weight]+it.value, leave = dp[i-1][w]
        push(i, w, [], `${it.name}(w=${it.weight},v=${it.value}): take(${take}) vs leave(${leave})`)
        dp[i][w] = Math.max(take, leave)
      } else {
        dp[i][w] = dp[i-1][w]
        push(i, w, [], `${it.name} too heavy (${it.weight} > cap ${w}), skip`)
      }
      push(i, w, [], `dp[${i}][${w}] = ${dp[i][w]}`)
    }
  }
  // Traceback
  const sel = new Array(n).fill(false); let wl = W
  for (let ii = n; ii > 0; ii--) { if (dp[ii][wl] !== dp[ii-1][wl]) { sel[ii-1]=true; wl-=items[ii-1].weight } }
  push(-1,-1, sel, `Optimal = $${dp[n][W]} — ${items.filter((_,i)=>sel[i]).map(it=>it.name).join(", ")}`)
  return frames
}

// ─── Sub-visualizations ───────────────────────────────────────────

function FibViz({ f }: { f: FibFrame }) {
  return (
    <div className="flex flex-wrap gap-2 pb-2">
      {f.dp.map((val, i) => {
        const act = i === f.active, use = f.using.includes(i), filled = val !== null
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className="font-mono text-[9px] text-faint">F({i})</span>
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-mono text-sm font-bold transition-all duration-150"
              style={{
                background: act ? "rgba(0,217,187,0.22)" : use ? "rgba(124,58,237,0.18)" : filled ? "rgba(0,217,187,0.06)" : "var(--color-surface)",
                border: `2px solid ${act ? "#00d9bb" : use ? "#7c3aed" : filled ? "rgba(0,217,187,0.25)" : "var(--color-border)"}`,
                color: act ? "#00d9bb" : use ? "#a5b4fc" : "var(--color-text)",
                boxShadow: act ? "0 0 14px rgba(0,217,187,0.35)" : use ? "0 0 10px rgba(124,58,237,0.25)" : "none",
              }}
            >
              {val === null ? "?" : val > 99999 ? "…" : String(val)}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function LCSTableViz({ f, s1, s2 }: { f: LCSFrame; s1: string; s2: string }) {
  const maxVal = Math.max(...f.dp.flat(), 1)
  const isAct  = (i:number,j:number) => f.active[0]===i && f.active[1]===j
  const isRef  = (i:number,j:number) => f.refs.some(([ri,rj])=>ri===i&&rj===j)
  const isPath = (i:number,j:number) => f.path.some(([pi,pj])=>pi===i&&pj===j)
  return (
    <div className="overflow-auto">
      <table className="font-mono text-xs" style={{ borderCollapse: "separate", borderSpacing: 2 }}>
        <thead>
          <tr>
            <td className="w-10 h-8 text-center text-faint text-[9px]"></td>
            <td className="w-8 h-8 text-center font-bold text-faint text-[10px]">ε</td>
            {s2.split("").map((c,j) => <td key={j} className="w-8 h-8 text-center font-bold text-[11px]" style={{color:"#7c3aed"}}>{c}</td>)}
          </tr>
        </thead>
        <tbody>
          {f.dp.map((row,i) => (
            <tr key={i}>
              <td className="w-10 h-8 text-center font-bold text-[11px]" style={{color:"#7c3aed"}}>{i===0?"ε":s1[i-1]}</td>
              {row.map((val,j) => {
                const act=isAct(i,j), ref=isRef(i,j), path=isPath(i,j)
                return (
                  <td key={j} className="w-8 h-8 text-center rounded-lg transition-all duration-150"
                    style={{
                      background: act?"rgba(0,217,187,0.28)":path?"rgba(245,158,11,0.25)":ref?"rgba(124,58,237,0.22)":`rgba(0,217,187,${(val/maxVal)*0.3})`,
                      outline: `1.5px solid ${act?"#00d9bb":path?"#f59e0b":ref?"#7c3aed":"rgba(0,217,187,0.1)"}`,
                      color: act?"white":path?"#f59e0b":ref?"#a5b4fc":"var(--color-text)",
                      fontWeight: act||path ? 700 : 400,
                      boxShadow: act?"0 0 10px rgba(0,217,187,0.3)":path?"0 0 8px rgba(245,158,11,0.25)":"none",
                    }}>
                    {val}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {f.lcs && (
        <div className="mt-3 font-mono text-sm font-bold" style={{color:"#f59e0b"}}>
          LCS = &quot;{f.lcs}&quot;  (length {f.lcs.length})
        </div>
      )}
    </div>
  )
}

function KsTableViz({ f, items, W }: { f: KsFrame; items: KsItem[]; W: number }) {
  const maxVal = Math.max(...f.dp.flat(), 1)
  return (
    <div className="space-y-3 overflow-auto">
      {f.selected.some(Boolean) && (
        <div className="flex gap-2 flex-wrap">
          {items.map((it,i) => (
            <span key={i} className="px-2.5 py-1 rounded-lg border font-mono text-[10px] transition-all"
              style={{
                borderColor: f.selected[i]?"#f59e0b":"var(--color-border)",
                background: f.selected[i]?"rgba(245,158,11,0.15)":"transparent",
                color: f.selected[i]?"#f59e0b":"var(--color-faint)",
              }}>
              {it.name} w={it.weight} v={it.value} {f.selected[i]?"✓":""}
            </span>
          ))}
        </div>
      )}
      <table className="font-mono text-xs" style={{borderCollapse:"separate",borderSpacing:2}}>
        <thead>
          <tr>
            <td className="pr-3 text-[9px] text-faint whitespace-nowrap">item↓ / cap→</td>
            {Array.from({length:W+1},(_,w)=>(
              <td key={w} className="w-8 h-7 text-center text-faint text-[9px]">{w}</td>
            ))}
          </tr>
        </thead>
        <tbody>
          {f.dp.map((row,i) => (
            <tr key={i}>
              <td className="pr-3 text-[9px] whitespace-nowrap" style={{color:i===0?"var(--color-faint)":"#7c3aed"}}>
                {i===0?"—":`${items[i-1].name}(w${items[i-1].weight}v${items[i-1].value})`}
              </td>
              {row.map((val,w) => {
                const act = f.active[0]===i && f.active[1]===w
                return (
                  <td key={w} className="w-8 h-7 text-center rounded transition-all duration-100"
                    style={{
                      background: act?"rgba(0,217,187,0.28)":`rgba(0,217,187,${(val/maxVal)*0.28})`,
                      outline:`1.5px solid ${act?"#00d9bb":"rgba(0,217,187,0.08)"}`,
                      color: act?"white":"var(--color-text)",
                      fontWeight: act?700:400,
                      boxShadow: act?"0 0 8px rgba(0,217,187,0.3)":"none",
                    }}>
                    {val}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────

export default function DPViz() {
  const [mode,     setMode]     = useState<DPMode>("fibonacci")
  const [fibN,     setFibN]     = useState(10)
  const [s1,       setS1]       = useState("ABCDE")
  const [s2,       setS2]       = useState("ACBDE")
  const [ksW,      setKsW]      = useState(8)
  const [frames,   setFrames]   = useState<unknown[]>([])
  const [frame,    setFrame]    = useState(0)
  const [playing,  setPlaying]  = useState(false)
  const [delay,    setDelay]    = useState(180)
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  useEffect(() => {
    clearInterval(timerRef.current); setPlaying(false); setFrame(0)
    if (mode === "fibonacci")  setFrames(buildFib(fibN))
    else if (mode === "lcs")   setFrames(buildLCS(s1.slice(0,7), s2.slice(0,7)))
    else                       setFrames(buildKnapsack(KS_ITEMS, ksW))
  }, [mode, fibN, s1, s2, ksW])

  useEffect(() => {
    if (!playing || !frames.length) return
    timerRef.current = setInterval(() => {
      setFrame(f => {
        if (f >= frames.length - 1) { setPlaying(false); return f }
        return f + 1
      })
    }, delay)
    return () => clearInterval(timerRef.current)
  }, [playing, delay, frames])

  const cur = frames[frame] as Record<string,unknown> | undefined
  const info = (cur?.info as string) ?? ""

  return (
    <div className="space-y-4">
      {/* Mode tabs */}
      <div className="flex gap-2">
        {(["fibonacci","lcs","knapsack"] as DPMode[]).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className="flex-1 py-1.5 rounded-lg border font-mono text-xs transition-all"
            style={{
              borderColor: mode===m?"var(--color-teal)":"var(--color-border)",
              color: mode===m?"var(--color-teal)":"var(--color-muted)",
              background: mode===m?"rgba(0,217,187,0.09)":"transparent",
            }}>
            {m==="lcs"?"LCS (Longest Common Subsequence)":m==="knapsack"?"0/1 Knapsack":"Fibonacci"}
          </button>
        ))}
      </div>

      {/* Inputs */}
      {mode === "fibonacci" && (
        <div className="flex items-center gap-4 font-mono text-xs text-faint">
          <span>n = <span className="text-teal font-bold">{fibN}</span></span>
          <input type="range" min={2} max={15} value={fibN}
            onChange={e => setFibN(+e.target.value)} className="w-36 accent-teal" />
          <span className="text-[10px]">recurrence: F(n) = F(n-1) + F(n-2)</span>
        </div>
      )}
      {mode === "lcs" && (
        <div className="flex gap-3 items-center flex-wrap">
          <input value={s1} onChange={e => setS1(e.target.value.toUpperCase().replace(/[^A-Z]/g,""))} maxLength={7}
            placeholder="ABCDE" className="w-32 px-3 py-2 bg-surface border border-border rounded-lg font-mono text-sm text-text focus:outline-none focus:border-teal/60" />
          <span className="font-mono text-sm text-faint">vs</span>
          <input value={s2} onChange={e => setS2(e.target.value.toUpperCase().replace(/[^A-Z]/g,""))} maxLength={7}
            placeholder="ACBDE" className="w-32 px-3 py-2 bg-surface border border-border rounded-lg font-mono text-sm text-text focus:outline-none focus:border-teal/60" />
          <span className="font-mono text-[10px] text-faint">max 7 chars each</span>
        </div>
      )}
      {mode === "knapsack" && (
        <div className="space-y-2">
          <div className="flex items-center gap-4 font-mono text-xs text-faint">
            <span>Capacity = <span className="text-teal font-bold">{ksW}</span></span>
            <input type="range" min={2} max={12} value={ksW} onChange={e => setKsW(+e.target.value)} className="w-32 accent-teal" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {KS_ITEMS.map(it => (
              <span key={it.name} className="px-2 py-1 rounded-lg border border-border font-mono text-[10px] text-faint">
                {it.name}: weight={it.weight} value={it.value}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Visualization */}
      <div className="overflow-auto rounded-xl border border-border bg-surface p-4 min-h-32">
        {mode === "fibonacci" && cur && <FibViz f={cur as unknown as FibFrame} />}
        {mode === "lcs"       && cur && <LCSTableViz f={cur as unknown as LCSFrame} s1={s1.slice(0,7)} s2={s2.slice(0,7)} />}
        {mode === "knapsack"  && cur && <KsTableViz  f={cur as unknown as KsFrame}  items={KS_ITEMS} W={ksW} />}
      </div>

      {/* Info */}
      <div className="px-4 py-3 rounded-xl border border-border bg-surface min-h-[44px]">
        <p className="font-mono text-xs text-teal">{info}</p>
        <p className="font-mono text-[10px] text-faint mt-0.5">{frame} / {Math.max(frames.length-1,0)} steps</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 items-center">
        {playing
          ? <button onClick={() => setPlaying(false)} className="p-2 rounded-lg bg-teal text-bg"><Pause size={14}/></button>
          : <button onClick={() => setPlaying(true)}  className="p-2 rounded-lg bg-teal text-bg"><Play  size={14}/></button>}
        <button onClick={() => setFrame(f => Math.min(f+1, frames.length-1))}
          className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all">
          <SkipForward size={14}/>
        </button>
        <button onClick={() => { clearInterval(timerRef.current); setPlaying(false); setFrame(0) }}
          className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all">
          <RotateCcw size={14}/>
        </button>
        <label className="flex items-center gap-2 font-mono text-[11px] text-faint">
          Speed
          <input type="range" min={50} max={600} value={delay}
            onChange={e => setDelay(+e.target.value)} className="w-20 accent-teal" />
        </label>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 font-mono text-[10px] text-faint">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block border-2 border-teal bg-teal/20"/>&nbsp;active</span>
        {mode==="fibonacci"&&<span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block border-2 border-mk-purple bg-mk-purple/15"/>&nbsp;referenced</span>}
        {mode==="lcs"&&<><span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block border-2 border-mk-purple bg-mk-purple/15"/>&nbsp;referenced</span><span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block border-2 border-mk-amber bg-mk-amber/20"/>&nbsp;LCS path</span></>}
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded inline-block bg-teal/20 border border-teal/30"/>&nbsp;computed (brighter = larger value)</span>
      </div>
    </div>
  )
}
