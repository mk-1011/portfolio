"use client"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trash2, TrendingUp, TrendingDown, Wallet } from "lucide-react"

export const FINANCE_KEY = "mk-finance"

type TxType = "income" | "expense"

const CATEGORIES: Record<TxType, string[]> = {
  income:  ["Salary", "Freelance", "Investment", "Gift", "Other"],
  expense: ["Food", "Transport", "Entertainment", "Shopping", "Bills", "Health", "Education", "Other"],
}

const CAT_COLORS: Record<string, string> = {
  Salary: "#00d9bb", Freelance: "#22d3ee", Investment: "#a5b4fc", Gift: "#f9a8d4",
  Food: "#f59e0b", Transport: "#60a5fa", Entertainment: "#c084fc", Shopping: "#f87171",
  Bills: "#94a3b8", Health: "#34d399", Education: "#818cf8", Other: "#64748b",
}

export interface Transaction {
  id: string; amount: number; type: TxType
  category: string; note: string; date: string; createdAt: number
}

export default function FinanceTracker() {
  const [txs,    setTxs]    = useState<Transaction[]>([])
  const [type,   setType]   = useState<TxType>("expense")
  const [amount, setAmount] = useState("")
  const [cat,    setCat]    = useState("Food")
  const [note,   setNote]   = useState("")
  const [date,   setDate]   = useState(() => new Date().toISOString().slice(0, 10))
  const [filter, setFilter] = useState<"all" | TxType>("all")
  const initRef = useRef(true)

  useEffect(() => {
    try { const s = localStorage.getItem(FINANCE_KEY); if (s) setTxs(JSON.parse(s)) } catch {}
  }, [])

  useEffect(() => {
    if (initRef.current) { initRef.current = false; return }
    localStorage.setItem(FINANCE_KEY, JSON.stringify(txs))
  }, [txs])

  useEffect(() => { setCat(type === "expense" ? "Food" : "Salary") }, [type])

  function addTx() {
    const amt = parseFloat(amount)
    if (!amt || amt <= 0) return
    setTxs(prev => [
      { id: crypto.randomUUID(), amount: amt, type, category: cat, note: note.trim(), date, createdAt: Date.now() },
      ...prev,
    ])
    setAmount(""); setNote("")
  }

  const income   = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0)
  const expenses = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0)
  const balance  = income - expenses

  // Category breakdown (expenses only)
  const expByCat: Record<string, number> = {}
  txs.filter(t => t.type === "expense").forEach(t => { expByCat[t.category] = (expByCat[t.category] ?? 0) + t.amount })
  const maxCat = Math.max(...Object.values(expByCat), 1)
  const sortedCats = Object.entries(expByCat).sort((a, b) => b[1] - a[1])

  const visible = filter === "all" ? txs : txs.filter(t => t.type === filter)

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Balance", value: balance,  color: balance >= 0 ? "#00d9bb" : "#f87171", Icon: Wallet    },
          { label: "Income",  value: income,   color: "#22d3ee",                             Icon: TrendingUp   },
          { label: "Spent",   value: expenses, color: "#f59e0b",                             Icon: TrendingDown },
        ].map(({ label, value, color, Icon }) => (
          <div key={label} className="p-4 rounded-xl border bg-surface transition-all"
            style={{ borderColor: `${color}30` }}>
            <div className="flex items-center justify-between mb-2">
              <p className="font-mono text-[10px] text-faint uppercase tracking-wider">{label}</p>
              <Icon size={13} style={{ color }} />
            </div>
            <p className="font-display font-bold text-lg leading-none" style={{ color }}>
              ${Math.abs(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            {label === "Balance" && value !== 0 && (
              <p className="font-mono text-[9px] mt-1" style={{ color: `${color}80` }}>
                {value >= 0 ? "surplus" : "deficit"}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Add transaction form */}
        <div className="space-y-3">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider">New Transaction</p>

          {/* Type toggle */}
          <div className="flex rounded-xl border border-border overflow-hidden">
            {(["expense", "income"] as TxType[]).map(t => (
              <button key={t} onClick={() => setType(t)}
                className="flex-1 py-2 font-mono text-xs transition-all capitalize"
                style={{
                  background: type === t ? (t === "income" ? "rgba(34,211,238,0.12)" : "rgba(245,158,11,0.12)") : "transparent",
                  color:       type === t ? (t === "income" ? "#22d3ee"              : "#f59e0b")                : "var(--color-faint)",
                  fontWeight:  type === t ? "700" : "400",
                }}>
                {t === "income" ? "+ Income" : "- Expense"}
              </button>
            ))}
          </div>

          {/* Amount */}
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-faint select-none">$</span>
            <input
              type="number" min="0" step="0.01" value={amount}
              onChange={e => setAmount(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addTx()}
              placeholder="0.00"
              className="w-full pl-8 pr-4 py-2.5 bg-surface border border-border rounded-xl font-mono text-sm text-text placeholder:text-faint focus:outline-none focus:border-teal/60 transition-all"
            />
          </div>

          {/* Category */}
          <select value={cat} onChange={e => setCat(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl font-mono text-sm text-text focus:outline-none focus:border-teal/60 transition-all appearance-none">
            {CATEGORIES[type].map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Note + date row */}
          <div className="flex gap-2">
            <input value={note} onChange={e => setNote(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addTx()}
              placeholder="Note (optional)"
              className="flex-1 px-3 py-2.5 bg-surface border border-border rounded-xl font-mono text-xs text-text placeholder:text-faint focus:outline-none focus:border-teal/60 min-w-0" />
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              className="px-3 py-2.5 bg-surface border border-border rounded-xl font-mono text-xs text-text focus:outline-none focus:border-teal/60 shrink-0" />
          </div>

          <button onClick={addTx}
            className="w-full py-2.5 rounded-xl bg-teal text-bg font-mono text-sm font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_18px_var(--color-teal-dim)] transition-all">
            <Plus size={14} /> Add Transaction
          </button>
        </div>

        {/* Spending breakdown */}
        <div className="space-y-3">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider">Spending Breakdown</p>
          {sortedCats.length === 0 ? (
            <div className="h-full min-h-[160px] flex items-center justify-center border border-dashed border-border rounded-xl">
              <p className="font-mono text-xs text-faint">Add expenses to see breakdown</p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {sortedCats.map(([category, total]) => {
                const color = CAT_COLORS[category] ?? "#64748b"
                const pct   = (total / expenses) * 100
                return (
                  <div key={category}>
                    <div className="flex justify-between font-mono text-[10px] mb-1">
                      <span style={{ color }}>
                        <span className="w-1.5 h-1.5 rounded-full inline-block mr-1.5" style={{ background: color }} />
                        {category}
                      </span>
                      <span className="text-faint">${total.toFixed(2)} <span className="opacity-50">({pct.toFixed(0)}%)</span></span>
                    </div>
                    <div className="h-1.5 bg-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(total / maxCat) * 100}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        style={{ background: color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Transaction list */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider">
            Transactions <span className="ml-1 opacity-60">({txs.length})</span>
          </p>
          <div className="flex gap-1">
            {(["all", "income", "expense"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className="px-2.5 py-1 rounded-lg border font-mono text-[10px] transition-all capitalize"
                style={{
                  borderColor: filter === f ? "var(--color-teal)" : "var(--color-border)",
                  color:        filter === f ? "var(--color-teal)" : "var(--color-faint)",
                  background:   filter === f ? "rgba(0,217,187,0.08)" : "transparent",
                }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
          <AnimatePresence>
            {visible.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="py-10 text-center font-mono text-xs text-faint border border-dashed border-border rounded-xl">
                No transactions
              </motion.div>
            )}
            {visible.map(tx => {
              const color = CAT_COLORS[tx.category] ?? "#64748b"
              return (
                <motion.div key={tx.id}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border bg-surface group hover:border-teal/20 transition-all"
                >
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="font-mono text-xs font-medium text-text truncate">{tx.category}</span>
                      {tx.note && <span className="font-mono text-[9px] text-faint truncate">{tx.note}</span>}
                    </div>
                    <span className="font-mono text-[9px] text-faint">{tx.date}</span>
                  </div>

                  <span className="font-mono text-sm font-bold shrink-0"
                    style={{ color: tx.type === "income" ? "#22d3ee" : "#f87171" }}>
                    {tx.type === "income" ? "+" : "−"}${tx.amount.toFixed(2)}
                  </span>

                  <button onClick={() => setTxs(p => p.filter(t => t.id !== tx.id))}
                    className="text-faint hover:text-mk-red opacity-0 group-hover:opacity-100 transition-all shrink-0 p-0.5">
                    <Trash2 size={12} />
                  </button>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {txs.length > 0 && (
          <button
            onClick={() => { if (window.confirm("Clear all transactions?")) setTxs([]) }}
            className="font-mono text-[10px] text-faint hover:text-mk-red transition-colors"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  )
}
