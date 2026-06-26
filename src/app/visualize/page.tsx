// VISUALIZE PAGE — temporarily disabled, coming soon
"use client"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export default function VisualizePage() {
  return (
    <>
      <Navbar />
      <main className="pt-40 pb-24 min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-6xl">🔬</p>
          <h1 className="font-display font-bold text-3xl text-text">Coming Soon</h1>
          <p className="font-mono text-sm text-faint max-w-sm mx-auto leading-relaxed">
            Interactive algorithm visualizer — sorting, graph traversal, attention mechanisms, and more.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}

/* ── ORIGINAL VISUALIZE CODE — commented out, restore when ready ──

import { useState } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { BarChart2, Network, Brain, BookOpen, Clock } from "lucide-react"

const SortingViz   = dynamic(() => import("@/components/visualize/SortingViz"),   { ssr: false })
const GraphViz     = dynamic(() => import("@/components/visualize/GraphViz"),     { ssr: false })
const AttentionViz = dynamic(() => import("@/components/visualize/AttentionViz"), { ssr: false })
const KMeansViz    = dynamic(() => import("@/components/visualize/KMeansViz"),    { ssr: false })
const DPViz        = dynamic(() => import("@/components/visualize/DPViz"),        { ssr: false })

type Category = "dsa" | "ml" | "dl" | "papers"

const CATEGORIES = [
  { id: "dsa",    label: "DSA",              color: "#c8965c" },
  { id: "ml",     label: "Machine Learning", color: "#8b7fd0" },
  { id: "dl",     label: "Deep Learning",    color: "#e8b84a" },
  { id: "papers", label: "AI Papers",        color: "#5db8a0" },
]

// ... rest of ALGOS array and full page component
// See git history for the full implementation

── END COMMENTED OUT ── */
