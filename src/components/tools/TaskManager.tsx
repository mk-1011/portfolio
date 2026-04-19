"use client"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trash2, CheckCircle2, Circle, Calendar } from "lucide-react"

export type Priority = "low" | "medium" | "high"
export type Column   = "todo" | "in-progress" | "done"

export interface Task {
  id: string
  text: string
  done: boolean
  priority: Priority
  createdAt: number
  dueDate?: string   // YYYY-MM-DD
  column?: Column
}

type Filter = "all" | "active" | "done"

export const PRIORITY_CONFIG: Record<Priority, { color: string; label: string }> = {
  low:    { color: "#22d3ee", label: "Low" },
  medium: { color: "#f59e0b", label: "Med" },
  high:   { color: "#ef4444", label: "High" },
}

export const LS_KEY = "mk-tasks"

export default function TaskManager() {
  const [tasks,    setTasks]    = useState<Task[]>([])
  const [input,    setInput]    = useState("")
  const [priority, setPriority] = useState<Priority>("medium")
  const [dueDate,  setDueDate]  = useState("")
  const [filter,   setFilter]   = useState<Filter>("all")
  const [showDate, setShowDate] = useState(false)
  const initRef = useRef(true)

  // Load once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) setTasks(JSON.parse(saved))
    } catch {}
  }, [])

  // Save — skip the very first invocation (tasks = [] before load re-renders)
  useEffect(() => {
    if (initRef.current) { initRef.current = false; return }
    localStorage.setItem(LS_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    if (!input.trim()) return
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        text: input.trim(),
        done: false,
        priority,
        createdAt: Date.now(),
        dueDate: dueDate || undefined,
        column: "todo",
      },
      ...prev,
    ])
    setInput("")
    setDueDate("")
    setShowDate(false)
  }

  function toggle(id: string) {
    setTasks((prev) => prev.map((t) =>
      t.id === id ? { ...t, done: !t.done, column: !t.done ? "done" : "todo" } : t
    ))
  }

  function remove(id: string) { setTasks((prev) => prev.filter((t) => t.id !== id)) }
  function clearDone()        { setTasks((prev) => prev.filter((t) => !t.done)) }

  const filtered  = tasks.filter((t) => filter === "all" ? true : filter === "active" ? !t.done : t.done)
  const doneCount = tasks.filter((t) => t.done).length

  const today = new Date().toISOString().split("T")[0]

  return (
    <div className="flex flex-col gap-5 max-w-lg">
      {/* Input */}
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            className="flex-1 bg-surface border border-border rounded-lg px-4 py-2.5 text-sm text-text placeholder:text-faint focus:outline-none focus:border-teal/60 focus:shadow-[0_0_0_2px_var(--color-teal-glow)] font-body transition-all"
          />
          <button
            onClick={() => setShowDate(v => !v)}
            title="Set due date"
            className="px-3 py-2.5 rounded-lg border border-border text-faint hover:text-mk-amber hover:border-mk-amber/40 transition-all"
          >
            <Calendar size={15} />
          </button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={addTask}
            className="px-4 py-2.5 rounded-lg bg-teal text-bg font-mono text-sm font-bold hover:shadow-[0_0_16px_var(--color-teal-dim)] transition-all"
          >
            <Plus size={16} />
          </motion.button>
        </div>

        {/* Priority + optional date row */}
        <div className="flex gap-2 flex-wrap">
          {(Object.keys(PRIORITY_CONFIG) as Priority[]).map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className="flex-1 py-1 rounded-md border font-mono text-[11px] transition-all duration-200"
              style={{
                borderColor: priority === p ? PRIORITY_CONFIG[p].color : "var(--color-border)",
                color:       priority === p ? PRIORITY_CONFIG[p].color : "var(--color-faint)",
                background:  priority === p ? `${PRIORITY_CONFIG[p].color}15` : "transparent",
              }}
            >
              {PRIORITY_CONFIG[p].label}
            </button>
          ))}
          <AnimatePresence>
            {showDate && (
              <motion.input
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                type="date"
                value={dueDate}
                min={today}
                onChange={(e) => setDueDate(e.target.value)}
                className="bg-surface border border-mk-amber/40 rounded-md px-2 py-1 text-xs text-mk-amber font-mono focus:outline-none focus:border-mk-amber/80 transition-all"
                style={{ colorScheme: "dark" }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {(["all", "active", "done"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1 rounded-md font-mono text-xs transition-all duration-200"
              style={{
                background: filter === f ? "var(--color-teal-glow)" : "transparent",
                color:      filter === f ? "var(--color-teal)"      : "var(--color-faint)",
                border:     `1px solid ${filter === f ? "var(--color-teal)" : "transparent"}`,
              }}
            >
              {f}
            </button>
          ))}
        </div>
        {doneCount > 0 && (
          <button onClick={clearDone} className="font-mono text-[11px] text-faint hover:text-mk-red transition-colors">
            Clear done ({doneCount})
          </button>
        )}
      </div>

      {/* Task list */}
      <div className="space-y-2 min-h-[200px]">
        <AnimatePresence>
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex items-center justify-center h-32 text-faint font-mono text-xs"
            >
              {filter === "all" ? "No tasks yet — add one above!" : `No ${filter} tasks`}
            </motion.div>
          )}
          {filtered.map((task) => {
            const pc        = PRIORITY_CONFIG[task.priority]
            const isOverdue = task.dueDate && !task.done && task.dueDate < today
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -12, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, x: 12, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
                className="flex items-center gap-3 p-3 rounded-lg border border-border bg-surface group hover:border-border-bright transition-colors"
              >
                <button onClick={() => toggle(task.id)} className="shrink-0 text-muted hover:text-teal transition-colors">
                  {task.done
                    ? <CheckCircle2 size={18} className="text-teal" />
                    : <Circle size={18} />}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm truncate ${task.done ? "line-through text-faint" : "text-text"}`}>
                    {task.text}
                  </p>
                  {task.dueDate && (
                    <p className={`font-mono text-[10px] mt-0.5 ${isOverdue ? "text-mk-red" : "text-faint"}`}>
                      {isOverdue ? "⚠ " : ""}due {task.dueDate}
                    </p>
                  )}
                </div>
                <span
                  className="shrink-0 font-mono text-[10px] px-1.5 py-0.5 rounded"
                  style={{ color: pc.color, background: `${pc.color}15` }}
                >
                  {pc.label}
                </span>
                <button
                  onClick={() => remove(task.id)}
                  className="shrink-0 text-faint hover:text-mk-red opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={13} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="flex items-center gap-4 pt-2 border-t border-border">
        <span className="font-mono text-xs text-faint">{tasks.length - doneCount} remaining</span>
        <div className="flex-1 h-1 rounded-full bg-border overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-teal"
            animate={{ width: tasks.length ? `${(doneCount / tasks.length) * 100}%` : "0%" }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <span className="font-mono text-xs text-teal">
          {tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0}%
        </span>
      </div>
    </div>
  )
}
