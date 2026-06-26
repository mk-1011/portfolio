"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Timer, CheckSquare, CalendarDays, LayoutDashboard, DollarSign } from "lucide-react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import Pomodoro from "@/components/tools/Pomodoro"
import TaskManager from "@/components/tools/TaskManager"
import MiniCalendar from "@/components/tools/MiniCalendar"
import KanbanBoard from "@/components/tools/KanbanBoard"
import FinanceTracker from "@/components/tools/FinanceTracker"

type Tool = "pomodoro" | "tasks" | "kanban" | "calendar" | "finance"

const TOOLS: Record<Tool, { icon: React.ElementType; label: string; desc: string; color: string }> = {
  pomodoro: {
    icon: Timer,
    label: "Pomodoro",
    desc: "Focus timer with ambient sounds",
    color: "#00d9bb",
  },
  tasks: {
    icon: CheckSquare,
    label: "Tasks",
    desc: "Priority task list",
    color: "#7c3aed",
  },
  kanban: {
    icon: LayoutDashboard,
    label: "Kanban",
    desc: "Visual board — shared with tasks",
    color: "#22d3ee",
  },
  calendar: {
    icon: CalendarDays,
    label: "Calendar",
    desc: "Monthly view with notes",
    color: "#f59e0b",
  },
  finance: {
    icon: DollarSign,
    label: "Finance",
    desc: "Income, expenses & breakdown",
    color: "#4ade80",
  },
}

export default function ToolsPage() {
  const [active, setActive] = useState<Tool>("pomodoro")
  const { color } = TOOLS[active]

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-teal" />
              <span className="font-mono text-teal text-sm tracking-widest">PRODUCTIVITY SUITE</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-text">
              Mini{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00d9bb, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Tools
              </span>
            </h1>
            <p className="text-muted max-w-xl">
              A small productivity suite built for myself. Focus, track, plan — all in one place.
              Tasks and Kanban share the same list.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[240px_1fr] gap-6">
            {/* Sidebar */}
            <div className="flex lg:flex-col gap-2">
              {(Object.entries(TOOLS) as [Tool, typeof TOOLS[Tool]][]).map(([key, t]) => {
                const isActive = key === active
                const Icon = t.icon
                return (
                  <motion.button
                    key={key}
                    onClick={() => setActive(key)}
                    whileHover={{ x: 2, boxShadow: isActive ? `0 0 20px ${t.color}18` : `0 0 12px ${t.color}10` }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className={`relative flex items-center gap-3 p-3 rounded-xl border text-left w-full transition-all duration-200 ${
                      !isActive ? "hover:border-white/10" : ""
                    }`}
                    style={{
                      borderColor: isActive ? `${t.color}50` : "var(--color-border)",
                      background:  isActive ? `${t.color}10` : "var(--color-surface)",
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="tool-indicator"
                        className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
                        style={{ background: t.color }}
                      />
                    )}
                    <span style={{ color: t.color }}>
                      {/* @ts-expect-error lucide typing */}
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="font-mono text-sm text-text">{t.label}</p>
                      <p className="font-mono text-[10px] text-faint mt-0.5 hidden sm:block">{t.desc}</p>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Main panel */}
            <div
              className="rounded-2xl border p-6 sm:p-8 glass transition-all duration-500"
              style={{ borderColor: `${color}30`, background: `${color}05` }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
                >
                  <div className="mb-6">
                    <h2 className="font-display font-bold text-2xl text-text">
                      {TOOLS[active].label}
                    </h2>
                    <p className="font-mono text-sm text-faint mt-1">{TOOLS[active].desc}</p>
                  </div>
                  {active === "pomodoro" && <Pomodoro />}
                  {active === "tasks"    && <TaskManager />}
                  {active === "kanban"   && <KanbanBoard />}
                  {active === "calendar" && <MiniCalendar />}
                  {active === "finance"  && <FinanceTracker />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
