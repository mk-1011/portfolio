"use client"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trash2, ChevronRight, ChevronLeft } from "lucide-react"
import { type Task, type Priority, type Column, PRIORITY_CONFIG, LS_KEY as LSKEY } from "./TaskManager"

type KTask = Task

const COLS: { id: Column; label: string; color: string }[] = [
  { id: "todo",        label: "Todo",        color: "#475569" },
  { id: "in-progress", label: "In Progress", color: "#7c3aed" },
  { id: "done",        label: "Done",        color: "#00d9bb" },
]

function getCol(task: KTask): Column {
  return task.column ?? (task.done ? "done" : "todo")
}

export default function KanbanBoard() {
  const [tasks,    setTasks]   = useState<KTask[]>([])
  const [newText,  setNewText] = useState("")
  const [newPri,   setNewPri]  = useState<Priority>("medium")
  const loadedRef              = useRef(false)

  // Load once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LSKEY)
      if (raw) {
        const parsed: KTask[] = JSON.parse(raw)
        setTasks(parsed.map(t => ({ ...t, column: t.column ?? (t.done ? "done" : "todo") })))
      }
    } catch {}
    loadedRef.current = true
  }, [])

  // Save only after initial load (prevents wiping data on mount)
  useEffect(() => {
    if (!loadedRef.current) return
    localStorage.setItem(LSKEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    if (!newText.trim()) return
    setTasks(prev => [
      { id: crypto.randomUUID(), text: newText.trim(), done: false, priority: newPri, createdAt: Date.now(), column: "todo" as Column },
      ...prev,
    ])
    setNewText("")
  }

  function moveTask(id: string, to: Column) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, column: to, done: to === "done" } : t))
  }

  function removeTask(id: string) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="space-y-5">
      {/* Add card row */}
      <div className="flex gap-2 flex-wrap">
        <input
          value={newText}
          onChange={e => setNewText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="Add a card..."
          className="flex-1 min-w-40 bg-surface border border-border rounded-lg px-4 py-2.5 text-sm text-text placeholder:text-faint focus:outline-none focus:border-teal/60 font-body transition-all"
        />
        <div className="flex gap-1">
          {(Object.keys(PRIORITY_CONFIG) as Priority[]).map(p => (
            <button
              key={p}
              onClick={() => setNewPri(p)}
              className="px-2.5 py-2.5 rounded-lg border font-mono text-[11px] transition-all"
              style={{
                borderColor: newPri === p ? PRIORITY_CONFIG[p].color : "var(--color-border)",
                color:        newPri === p ? PRIORITY_CONFIG[p].color : "var(--color-faint)",
                background:   newPri === p ? `${PRIORITY_CONFIG[p].color}15` : "transparent",
              }}
            >
              {PRIORITY_CONFIG[p].label}
            </button>
          ))}
        </div>
        <button
          onClick={addTask}
          className="px-4 py-2.5 rounded-lg bg-teal text-bg font-mono text-sm font-bold hover:shadow-[0_0_16px_var(--color-teal-dim)] transition-all"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Board */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {COLS.map((col, ci) => {
          const colTasks = tasks.filter(t => getCol(t) === col.id)
          return (
            <div
              key={col.id}
              className="rounded-xl border border-border bg-surface/40 p-4 min-h-52 flex flex-col"
            >
              {/* Column header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: col.color }}>
                    {col.label}
                  </span>
                </div>
                <span
                  className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                  style={{ color: col.color, background: `${col.color}15` }}
                >
                  {colTasks.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-2 flex-1">
                <AnimatePresence>
                  {colTasks.map(task => {
                    const pc      = PRIORITY_CONFIG[task.priority]
                    const prevCol = COLS[ci - 1]?.id
                    const nextCol = COLS[ci + 1]?.id
                    return (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 rounded-lg border border-border bg-surface group"
                        style={{ borderLeft: `3px solid ${pc.color}` }}
                      >
                        <p className={`text-sm leading-snug mb-1 ${task.done ? "line-through text-faint" : "text-text"}`}>
                          {task.text}
                        </p>
                        {task.dueDate && (
                          <p className="font-mono text-[9px] text-faint mb-2">due {task.dueDate}</p>
                        )}
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                            style={{ color: pc.color, background: `${pc.color}15` }}
                          >
                            {pc.label}
                          </span>
                          <div className="flex gap-0.5">
                            {prevCol && (
                              <button onClick={() => moveTask(task.id, prevCol)} title="Move left"
                                className="p-1 rounded text-faint hover:text-mk-purple transition-colors">
                                <ChevronLeft size={12} />
                              </button>
                            )}
                            {nextCol && (
                              <button onClick={() => moveTask(task.id, nextCol)} title="Move right"
                                className="p-1 rounded text-faint hover:text-teal transition-colors">
                                <ChevronRight size={12} />
                              </button>
                            )}
                            <button onClick={() => removeTask(task.id)} title="Delete"
                              className="p-1 rounded text-faint hover:text-mk-red transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>

                {colTasks.length === 0 && (
                  <div className="flex-1 flex items-center justify-center min-h-16 text-faint font-mono text-xs border border-dashed border-border rounded-lg">
                    empty
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary bar */}
      <div className="flex items-center gap-3 pt-1 border-t border-border">
        {COLS.map(col => {
          const n = tasks.filter(t => getCol(t) === col.id).length
          return (
            <span key={col.id} className="font-mono text-[11px]" style={{ color: col.color }}>
              {n} {col.label.toLowerCase()}
            </span>
          )
        })}
        <div className="flex-1 h-1 rounded-full bg-border overflow-hidden ml-2">
          <motion.div
            className="h-full rounded-full bg-teal"
            animate={{ width: tasks.length ? `${(tasks.filter(t => getCol(t) === "done").length / tasks.length) * 100}%` : "0%" }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
    </div>
  )
}
