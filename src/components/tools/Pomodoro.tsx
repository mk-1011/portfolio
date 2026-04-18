"use client"
import { useState, useEffect, useRef, useCallback } from "react"
import { motion } from "framer-motion"
import { Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { formatTime } from "@/lib/utils"

type Mode = "focus" | "short" | "long"

const MODES: Record<Mode, { label: string; seconds: number; color: string }> = {
  focus:  { label: "Focus",       seconds: 25 * 60, color: "#00d9bb" },
  short:  { label: "Short Break", seconds: 5  * 60, color: "#7c3aed" },
  long:   { label: "Long Break",  seconds: 15 * 60, color: "#f59e0b" },
}

type Ambient = "none" | "rain" | "white" | "forest"

export default function Pomodoro() {
  const [mode, setMode] = useState<Mode>("focus")
  const [timeLeft, setTimeLeft] = useState(MODES.focus.seconds)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [ambient, setAmbient] = useState<Ambient>("none")
  const [ambientOn, setAmbientOn] = useState(false)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const ambientNodeRef = useRef<{ source: AudioBufferSourceNode; gain: GainNode } | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const total = MODES[mode].seconds
  const color = MODES[mode].color
  const pct = (timeLeft / total) * 100
  const RADIUS = 90
  const CIRC = 2 * Math.PI * RADIUS
  const dash = (pct / 100) * CIRC

  // Timer
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current!)
            setRunning(false)
            playDing()
            if (mode === "focus") setSessions((s) => s + 1)
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running, mode])

  function getCtx() {
    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext()
    return audioCtxRef.current
  }

  function playDing() {
    try {
      const ctx = getCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain); gain.connect(ctx.destination)
      osc.frequency.setValueAtTime(880, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.4)
      gain.gain.setValueAtTime(0.4, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 1)
    } catch {}
  }

  const startAmbient = useCallback((type: Ambient) => {
    if (type === "none") return
    try {
      const ctx = getCtx()
      const bufLen = ctx.sampleRate * 4
      const buf = ctx.createBuffer(2, bufLen, ctx.sampleRate)
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.15, ctx.currentTime)

      if (type === "white" || type === "rain") {
        for (let ch = 0; ch < 2; ch++) {
          const data = buf.getChannelData(ch)
          let b0 = 0, b1 = 0, b2 = 0
          for (let i = 0; i < bufLen; i++) {
            const white = Math.random() * 2 - 1
            if (type === "rain") {
              b0 = 0.99886 * b0 + white * 0.0555179
              b1 = 0.99332 * b1 + white * 0.0750759
              b2 = 0.96900 * b2 + white * 0.1538520
              data[i] = (b0 + b1 + b2 + white * 0.0782232) * 0.11
            } else {
              data[i] = white * 0.3
            }
          }
        }
      } else if (type === "forest") {
        for (let ch = 0; ch < 2; ch++) {
          const data = buf.getChannelData(ch)
          for (let i = 0; i < bufLen; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.sin(i / 400) * 0.15
          }
        }
      }

      const filter = ctx.createBiquadFilter()
      filter.type = type === "rain" ? "bandpass" : "lowpass"
      filter.frequency.value = type === "rain" ? 800 : 2000

      const source = ctx.createBufferSource()
      source.buffer = buf
      source.loop = true
      source.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)
      source.start()
      ambientNodeRef.current = { source, gain }
    } catch {}
  }, [])

  const stopAmbient = useCallback(() => {
    try {
      ambientNodeRef.current?.source.stop()
      ambientNodeRef.current = null
    } catch {}
  }, [])

  const toggleAmbient = () => {
    if (ambientOn) {
      stopAmbient()
      setAmbientOn(false)
    } else {
      startAmbient(ambient)
      setAmbientOn(true)
    }
  }

  function changeMode(m: Mode) {
    setMode(m)
    setTimeLeft(MODES[m].seconds)
    setRunning(false)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  function reset() {
    setTimeLeft(MODES[mode].seconds)
    setRunning(false)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  return (
    <div className="flex flex-col items-center gap-8 max-w-sm mx-auto">
      {/* Mode tabs */}
      <div className="flex gap-1 p-1 rounded-lg border border-border bg-surface w-full">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m)}
            className="flex-1 py-1.5 rounded-md font-mono text-xs transition-all duration-200"
            style={{
              background: mode === m ? MODES[m].color : "transparent",
              color: mode === m ? "var(--color-bg)" : "var(--color-muted)",
            }}
          >
            {MODES[m].label}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <div className="relative flex items-center justify-center">
        <svg width="220" height="220">
          <circle cx="110" cy="110" r={RADIUS} fill="none" stroke="var(--color-border)" strokeWidth="6" />
          <motion.circle
            cx="110" cy="110" r={RADIUS}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${CIRC}`}
            strokeDashoffset={CIRC - dash}
            transform="rotate(-90 110 110)"
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
            animate={{ strokeDashoffset: CIRC - dash }}
            transition={{ duration: 0.8 }}
          />
        </svg>
        <div className="absolute text-center">
          <div className="font-mono font-bold text-4xl text-text" style={{ textShadow: `0 0 20px ${color}50` }}>
            {formatTime(timeLeft)}
          </div>
          <div className="font-mono text-xs mt-1" style={{ color }}>
            {MODES[mode].label}
          </div>
          <div className="font-mono text-[10px] text-faint mt-0.5">
            Session #{sessions + 1}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="p-3 rounded-full border border-border text-muted hover:text-text hover:border-border-bright transition-all"
        >
          <RotateCcw size={16} />
        </button>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => setRunning((r) => !r)}
          className="w-16 h-16 rounded-full font-mono text-bg font-bold transition-all hover:opacity-90"
          style={{ background: color, boxShadow: `0 0 24px ${color}50` }}
        >
          {running ? <Pause size={22} className="mx-auto" /> : <Play size={22} className="mx-auto ml-4" />}
        </motion.button>
        <button
          onClick={toggleAmbient}
          className={`p-3 rounded-full border transition-all ${ambientOn ? "border-teal text-teal" : "border-border text-muted"}`}
        >
          {ambientOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>

      {/* Ambient sound picker */}
      <div className="w-full space-y-2">
        <p className="font-mono text-[10px] text-faint uppercase tracking-wider text-center">Ambient Sound</p>
        <div className="grid grid-cols-4 gap-2">
          {(["none", "rain", "white", "forest"] as Ambient[]).map((a) => (
            <button
              key={a}
              onClick={() => {
                setAmbient(a)
                if (ambientOn) { stopAmbient(); if (a !== "none") startAmbient(a) }
              }}
              className="py-1.5 rounded-md border font-mono text-[11px] transition-all duration-200"
              style={{
                borderColor: ambient === a ? "var(--color-teal)" : "var(--color-border)",
                color: ambient === a ? "var(--color-teal)" : "var(--color-muted)",
                background: ambient === a ? "var(--color-teal-glow)" : "transparent",
              }}
            >
              {a === "none" ? "None" : a === "rain" ? "🌧 Rain" : a === "white" ? "〰 White" : "🌿 Forest"}
            </button>
          ))}
        </div>
      </div>

      {/* Session counter */}
      <div className="flex items-center gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full"
            style={{ background: i < sessions % 4 ? color : "var(--color-border)" }}
          />
        ))}
        <span className="font-mono text-xs text-faint ml-2">{sessions} completed</span>
      </div>
    </div>
  )
}
