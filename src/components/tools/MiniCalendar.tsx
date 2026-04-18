"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"]

const LS_KEY = "mk-calendar-notes"

interface Note { text: string }

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

export default function MiniCalendar() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [notes, setNotes] = useState<Record<string, Note>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [noteInput, setNoteInput] = useState("")

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) setNotes(JSON.parse(saved))
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(notes))
  }, [notes])

  function prevMonth() {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
  }
  function nextMonth() {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
  }

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  )
  while (cells.length % 7 !== 0) cells.push(null)

  function openDay(day: number) {
    const key = dateKey(year, month, day)
    setSelected(key)
    setNoteInput(notes[key]?.text ?? "")
  }

  function saveNote() {
    if (!selected) return
    if (noteInput.trim()) {
      setNotes(prev => ({ ...prev, [selected]: { text: noteInput.trim() } }))
    } else {
      setNotes(prev => { const n = { ...prev }; delete n[selected]; return n })
    }
    setSelected(null)
  }

  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear()

  return (
    <div className="max-w-sm mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={prevMonth} className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all">
          <ChevronLeft size={16} />
        </button>
        <div className="text-center">
          <p className="font-display font-semibold text-text">{MONTHS[month]}</p>
          <p className="font-mono text-xs text-faint">{year}</p>
        </div>
        <button onClick={nextMonth} className="p-2 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 transition-all">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (
          <div key={d} className="text-center font-mono text-[10px] text-faint py-1">{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />
          const key = dateKey(year, month, day)
          const hasNote = !!notes[key]
          const isT = isToday(day)
          return (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openDay(day)}
              className="relative aspect-square flex flex-col items-center justify-center rounded-lg text-sm font-mono transition-all duration-200"
              style={{
                background: isT ? "var(--color-teal)" : "var(--color-surface)",
                color: isT ? "var(--color-bg)" : "var(--color-text)",
                border: `1px solid ${isT ? "var(--color-teal)" : "var(--color-border)"}`,
                boxShadow: isT ? "0 0 12px var(--color-teal-dim)" : "none",
              }}
            >
              {day}
              {hasNote && (
                <span
                  className="absolute bottom-1 w-1 h-1 rounded-full"
                  style={{ background: isT ? "var(--color-bg)" : "var(--color-teal)" }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Note count */}
      <p className="font-mono text-xs text-faint text-center">
        {Object.keys(notes).length} note{Object.keys(notes).length !== 1 ? "s" : ""} this month
      </p>

      {/* Note modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-xs p-5 rounded-2xl border border-border bg-surface glass"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-sm text-teal">{selected}</p>
                <button onClick={() => setSelected(null)} className="text-faint hover:text-text">
                  <X size={16} />
                </button>
              </div>
              <textarea
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add a note for this day..."
                rows={4}
                autoFocus
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text placeholder:text-faint resize-none focus:outline-none focus:border-teal/60 font-body"
              />
              <div className="flex gap-2 mt-3">
                <button
                  onClick={saveNote}
                  className="flex-1 py-2 rounded-lg bg-teal text-bg font-mono text-xs font-bold"
                >
                  Save
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-lg border border-border text-muted font-mono text-xs"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
