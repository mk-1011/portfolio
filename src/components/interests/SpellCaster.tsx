"use client"
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const SPELLS = [
  {
    name: "Lumos",
    color: "#ffd700",
    glow: "#fffacd",
    description: "Light from your wand tip",
    emoji: "✨",
    count: 60,
    speed: 1.8,
    size: 3,
  },
  {
    name: "Expecto Patronum",
    color: "#a5b4fc",
    glow: "#e0e7ff",
    description: "A silver guardian rises",
    emoji: "🦌",
    count: 100,
    speed: 3,
    size: 3.5,
  },
  {
    name: "Wingardium Leviosa",
    color: "#60a5fa",
    glow: "#dbeafe",
    description: "Objects defy gravity",
    emoji: "🪄",
    count: 50,
    speed: 3.5,
    size: 2.5,
  },
  {
    name: "Expelliarmus",
    color: "#f87171",
    glow: "#fee2e2",
    description: "Disarms with force",
    emoji: "⚡",
    count: 80,
    speed: 10,
    size: 1.8,
  },
  {
    name: "Alohomora",
    color: "#fbbf24",
    glow: "#fef3c7",
    description: "Unlocks any lock",
    emoji: "🔓",
    count: 55,
    speed: 3,
    size: 2,
  },
  {
    name: "Avada Kedavra",
    color: "#4ade80",
    glow: "#dcfce7",
    description: "The killing curse",
    emoji: "💀",
    count: 140,
    speed: 12,
    size: 1.5,
  },
] as const

type Spell = typeof SPELLS[number]

interface Particle {
  x: number; y: number; vx: number; vy: number
  life: number; maxLife: number; size: number
  color: string; glow: string; gravity: number
}

export default function SpellCaster() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pRef      = useRef<Particle[]>([])
  const rafRef    = useRef(0)
  const mouseRef  = useRef({ x: 0.5, y: 0.5, inside: false })
  const activeRef = useRef<Spell | null>(null)

  const [active,  setActive]  = useState<Spell | null>(null)
  const [casting, setCasting] = useState(false)

  useEffect(() => { activeRef.current = active }, [active])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx    = canvas.getContext("2d")!

    const stars: { x: number; y: number; r: number; a: number; da: number }[] = []
    function buildStars() {
      stars.length = 0
      for (let i = 0; i < 90; i++) {
        stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.2 + 0.2, a: Math.random(), da: (Math.random() - 0.5) * 0.008 })
      }
    }

    function resize() {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      buildStars()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const s of stars) {
        s.a = Math.max(0.05, Math.min(1, s.a + s.da))
        if (Math.random() < 0.001) s.da = -s.da
        ctx.globalAlpha = s.a * 0.55
        ctx.fillStyle = "#ffffff"
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const spell = activeRef.current
      if (mouseRef.current.inside && spell) {
        const mx = mouseRef.current.x * canvas.width
        const my = mouseRef.current.y * canvas.height
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, 32)
        g.addColorStop(0, `${spell.glow}cc`)
        g.addColorStop(1, "transparent")
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(mx, my, 32, 0, Math.PI * 2); ctx.fill()
      }

      pRef.current = pRef.current.filter(p => p.life > 0)
      for (const p of pRef.current) {
        p.x += p.vx; p.y += p.vy
        p.vy += p.gravity; p.vx *= 0.992
        p.life--
        const a = p.life / p.maxLife
        ctx.globalAlpha = a
        ctx.shadowColor  = p.glow
        ctx.shadowBlur   = 14
        ctx.fillStyle    = p.color
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * a + 0.4, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0

      rafRef.current = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect() }
  }, [])

  function burst(cx: number, cy: number, spell: Spell) {
    const { count, speed, size, color, glow } = spell

    if (spell.name === "Lumos") {
      // Gentle starburst — slow, large, floats outward
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4
        const s = speed * (0.3 + Math.random() * 0.5)
        pRef.current.push({ x: cx, y: cy, vx: Math.cos(angle) * s, vy: Math.sin(angle) * s, life: 90 + Math.random() * 70, maxLife: 160, size: size * (0.8 + Math.random() * 0.8), color, glow, gravity: -0.005 })
      }
    } else if (spell.name === "Expecto Patronum") {
      // Wide expanding arc that drifts upward — ghostly wave
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5
        const s = speed * (0.4 + Math.random() * 1.0)
        pRef.current.push({ x: cx, y: cy, vx: Math.cos(angle) * s, vy: Math.sin(angle) * s - 2.5, life: 110 + Math.random() * 90, maxLife: 200, size: size * (0.7 + Math.random()), color, glow, gravity: -0.02 })
      }
    } else if (spell.name === "Wingardium Leviosa") {
      // Particles stream straight upward in loose columns
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 50
        pRef.current.push({ x: cx + spread, y: cy + Math.random() * 10, vx: (Math.random() - 0.5) * 0.6, vy: -(speed * (0.6 + Math.random() * 0.8)), life: 70 + Math.random() * 50, maxLife: 120, size: size * (0.6 + Math.random() * 0.7), color, glow, gravity: -0.06 })
      }
    } else if (spell.name === "Expelliarmus") {
      // Fast horizontal burst — two opposing beams
      for (let i = 0; i < count; i++) {
        const dir   = i < count / 2 ? 1 : -1
        const vAngle = (Math.random() - 0.5) * 0.5
        const s     = speed * (0.6 + Math.random() * 0.6)
        pRef.current.push({ x: cx, y: cy, vx: dir * s * Math.cos(vAngle), vy: Math.sin(vAngle) * s - 0.5, life: 25 + Math.random() * 25, maxLife: 50, size: size * (0.6 + Math.random() * 0.8), color, glow, gravity: 0.08 })
      }
    } else if (spell.name === "Alohomora") {
      // Clockwise spiral ring — like tumblers unlocking
      for (let i = 0; i < count; i++) {
        const angle  = (Math.PI * 2 * i) / count
        const radius = 20 + Math.random() * 15
        const tangX  = -Math.sin(angle) * speed * 0.7
        const tangY  =  Math.cos(angle) * speed * 0.7
        pRef.current.push({ x: cx + Math.cos(angle) * radius * 0.4, y: cy + Math.sin(angle) * radius * 0.4, vx: tangX + Math.cos(angle) * 0.5, vy: tangY + Math.sin(angle) * 0.5 - 0.3, life: 60 + Math.random() * 40, maxLife: 100, size: size * (0.7 + Math.random() * 0.6), color, glow, gravity: 0.02 })
      }
    } else if (spell.name === "Avada Kedavra") {
      // Dense narrow beam upward + shockwave ring
      for (let i = 0; i < count * 0.75; i++) {
        const spread = (Math.random() - 0.5) * 0.18
        const s = speed * (0.8 + Math.random() * 0.4)
        pRef.current.push({ x: cx + (Math.random() - 0.5) * 8, y: cy, vx: Math.sin(spread) * s * 0.3, vy: -s, life: 18 + Math.random() * 20, maxLife: 38, size: size * (0.5 + Math.random() * 0.7), color, glow, gravity: 0.0 })
      }
      for (let i = 0; i < count * 0.25; i++) {
        const angle = (Math.PI * 2 * i) / (count * 0.25)
        const s = speed * 0.35
        pRef.current.push({ x: cx, y: cy, vx: Math.cos(angle) * s, vy: Math.sin(angle) * s, life: 22 + Math.random() * 18, maxLife: 40, size: size, color, glow, gravity: 0.0 })
      }
    }
  }

  function handleCanvasClick(e: React.MouseEvent<HTMLCanvasElement>) {
    const spell = activeRef.current
    if (!spell) return
    const rect = canvasRef.current!.getBoundingClientRect()
    burst(e.clientX - rect.left, e.clientY - rect.top, spell)
    setCasting(true); setTimeout(() => setCasting(false), 500)
  }

  function handleMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
    const rect = canvasRef.current!.getBoundingClientRect()
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top)  / rect.height,
      inside: true,
    }
    const spell = activeRef.current
    if (!spell) return
    const trailChance = spell.name === "Avada Kedavra" ? 0.4 : spell.name === "Lumos" ? 0.1 : 0.18
    if (Math.random() < trailChance) {
      const gravity = spell.name === "Wingardium Leviosa" ? -0.04 : 0.02
      pRef.current.push({
        x: e.clientX - rect.left + (Math.random() - 0.5) * 6,
        y: e.clientY - rect.top  + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -Math.random() * 1.2,
        life: 12 + Math.random() * 14, maxLife: 26,
        size: 1 + Math.random() * 1.8,
        color: spell.color, glow: spell.glow, gravity,
      })
    }
  }

  function selectSpell(spell: Spell) {
    setActive(spell); setCasting(true); setTimeout(() => setCasting(false), 600)
    const canvas = canvasRef.current
    if (canvas) burst(canvas.width * 0.5, canvas.height * 0.44, spell)
  }

  return (
    <div className="w-full space-y-3">
      <div className="relative rounded-2xl overflow-hidden" style={{ height: 240, background: "linear-gradient(135deg, #050010, #020008, #000804)" }}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => { mouseRef.current.inside = false }}
          onClick={handleCanvasClick}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div key={active.name}
                initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.7, opacity: 0 }}
                className="text-center px-4"
              >
                <motion.p
                  className="font-mono text-xl font-bold tracking-[0.15em]"
                  style={{ color: active.color, textShadow: `0 0 30px ${active.glow}, 0 0 60px ${active.color}60` }}
                  animate={casting ? { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {active.emoji} {active.name.toUpperCase()}
                </motion.p>
                <p className="font-mono text-[10px] text-faint mt-1">{active.description}</p>
                <p className="font-mono text-[9px] mt-3" style={{ color: `${active.color}55` }}>
                  move cursor to trail · click to cast
                </p>
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2.2, repeat: Infinity }} className="text-center">
                <p className="text-5xl mb-2">🪄</p>
                <p className="font-mono text-xs text-faint">Choose a spell below</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {SPELLS.map((spell) => (
          <motion.button
            key={spell.name}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => selectSpell(spell)}
            className="p-3 rounded-xl border text-left transition-all"
            style={{
              borderColor: active?.name === spell.name ? spell.color   : `${spell.color}25`,
              background:   active?.name === spell.name ? `${spell.color}14` : `${spell.color}05`,
              boxShadow:    active?.name === spell.name ? `0 0 20px ${spell.color}25` : "none",
            }}
          >
            <span className="block font-mono text-[11px] font-bold mb-0.5" style={{ color: spell.color }}>
              {spell.emoji} {spell.name}
            </span>
            <span className="block font-mono text-[9px] leading-snug" style={{ color: `${spell.color}75` }}>
              {spell.description}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
