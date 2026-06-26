"use client"
import { useEffect, useRef } from "react"

const WORDS = [
  "Python", "Java", "Neo4j", "LangGraph", "FastAPI", "Spring Boot",
  "React", "Docker", "PyTorch", "LangChain", "PostgreSQL", "Qiskit",
  "TypeScript", "GraphDB", "TensorFlow", "AWS", "Agents", "RAG",
  "NLP", "ML", "AI", "λ", "∂", "Σ", "∆", "⊕", "∞", "⟨ψ|", "|0⟩",
  "Flask", "Scikit", "Pandas", "NumPy", "Git", "Redis", "Kafka",
  "LangSmith", "OpenAI", "Claude", "Embeddings", "Vector DB",
  "FastAPI", "Neo4j", "Cypher", "GNN", "RLHF", "LoRA", "Attention",
  "Transformer", "BERT", "GPT", "DFS", "BFS", "Dijkstra", "A*",
  "O(n log n)", "O(1)", "∇", "∫", "∏", "⊆", "∀", "∃", "→",
  "Multi-Agent", "Orchestration", "Graph RAG", "Semantic Search",
]

interface Particle {
  x: number; y: number
  vx: number; vy: number
  word: string
  opacity: number
  targetOpacity: number
  size: number
}

export default function FloatingGlyphs({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: -999, y: -999 })
  const particles = useRef<Particle[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener("resize", resize)

    // Init particles
    const N = Math.min(52, Math.floor((canvas.width * canvas.height) / 14000))
    particles.current = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      word: WORDS[Math.floor(Math.random() * WORDS.length)],
      opacity: Math.random() * 0.28 + 0.12,
      targetOpacity: Math.random() * 0.28 + 0.12,
      size: Math.random() * 4 + 10,
    }))

    const REPEL_RADIUS = 130
    const REPEL_STRENGTH = 1.8

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.current.forEach((p) => {
        // Mouse repulsion
        const dx = p.x - mouse.current.x
        const dy = p.y - mouse.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < REPEL_RADIUS && dist > 0) {
          const force = ((REPEL_RADIUS - dist) / REPEL_RADIUS) * REPEL_STRENGTH
          p.vx += (dx / dist) * force * 0.08
          p.vy += (dy / dist) * force * 0.08
        }

        // Damping
        p.vx *= 0.97
        p.vy *= 0.97

        // Clamp speed
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 1.5) { p.vx = (p.vx / speed) * 1.5; p.vy = (p.vy / speed) * 1.5 }

        p.x += p.vx
        p.y += p.vy

        // Wrap around
        if (p.x < -80) p.x = canvas.width + 80
        if (p.x > canvas.width + 80) p.x = -80
        if (p.y < -30) p.y = canvas.height + 30
        if (p.y > canvas.height + 30) p.y = -30

        // Opacity drift
        p.opacity += (p.targetOpacity - p.opacity) * 0.02
        if (Math.abs(p.opacity - p.targetOpacity) < 0.005) {
          p.targetOpacity = Math.random() * 0.28 + 0.12
        }

        // Draw
        ctx.save()
        ctx.font = `${p.size}px "JetBrains Mono", monospace`
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
        ctx.fillText(p.word, p.x, p.y)
        ctx.restore()
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onLeave = () => { mouse.current = { x: -999, y: -999 } }

    canvas.addEventListener("mousemove", onMove)
    canvas.addEventListener("mouseleave", onLeave)

    draw()
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("mousemove", onMove)
      canvas.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-auto ${className}`}
      style={{ opacity: 0.8 }}
    />
  )
}
