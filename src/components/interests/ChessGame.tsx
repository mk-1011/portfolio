"use client"
import { useState, useCallback, useEffect } from "react"
import { Chess } from "chess.js"
import { Chessboard } from "react-chessboard"
import { RotateCcw, Brain } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type GameResult = "ongoing" | "checkmate" | "draw" | "stalemate"

function getGameResult(game: Chess): GameResult {
  if (game.isCheckmate()) return "checkmate"
  if (game.isDraw())      return "draw"
  if (game.isStalemate()) return "stalemate"
  return "ongoing"
}

export default function ChessGame() {
  const [game,        setGame]        = useState(new Chess())
  const [status,      setStatus]      = useState<GameResult>("ongoing")
  const [lastMove,    setLastMove]    = useState<{ from: string; to: string } | null>(null)
  const [thinking,    setThinking]    = useState(false)
  const [orientation, setOrientation] = useState<"white" | "black">("white")
  const [moveHistory, setMoveHistory] = useState<string[]>([])
  const [selected,    setSelected]    = useState<string | null>(null)
  const [moveSquares, setMoveSquares] = useState<Record<string, React.CSSProperties>>({})

  const playerColor = orientation === "white" ? "w" : "b"

  const makeAIMove = useCallback((g: Chess) => {
    if (g.isGameOver()) return
    setThinking(true)
    setTimeout(() => {
      const moves = g.moves({ verbose: true })
      if (moves.length === 0) { setThinking(false); return }
      const priority = moves.filter(m => m.flags.includes("c") || m.flags.includes("k"))
      const chosen   = priority.length > 0 && Math.random() > 0.4
        ? priority[Math.floor(Math.random() * priority.length)]
        : moves[Math.floor(Math.random() * moves.length)]
      const ng = new Chess(g.fen())
      ng.move(chosen)
      setLastMove({ from: chosen.from, to: chosen.to })
      setMoveHistory(prev => [...prev, chosen.san])
      setGame(ng)
      setStatus(getGameResult(ng))
      setThinking(false)
    }, 480)
  }, [])

  // When player flips, trigger AI if it's now AI's turn
  useEffect(() => {
    if (status !== "ongoing" || thinking) return
    const aiColor = playerColor === "w" ? "b" : "w"
    if (game.turn() === aiColor) makeAIMove(game)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orientation])

  function clearSelection() {
    setSelected(null)
    setMoveSquares({})
  }

  function executeMove(from: string, to: string): boolean {
    if (thinking || status !== "ongoing") return false
    if (game.turn() !== playerColor) return false
    try {
      const ng   = new Chess(game.fen())
      const move = ng.move({ from, to, promotion: "q" })
      if (!move) return false
      clearSelection()
      setLastMove({ from: move.from, to: move.to })
      setMoveHistory(prev => [...prev, move.san])
      setGame(ng)
      const result = getGameResult(ng)
      setStatus(result)
      if (result === "ongoing") makeAIMove(ng)
      return true
    } catch {
      return false
    }
  }

  function onDrop({ sourceSquare, targetSquare }: { piece: unknown; sourceSquare: string; targetSquare: string | null }): boolean {
    if (!targetSquare) return false
    return executeMove(sourceSquare, targetSquare)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function onSquareClick(sq: any) {
    // react-chessboard v5 may pass string or object — handle both
    const square: string = typeof sq === "string" ? sq : (sq?.square ?? "")
    if (!square) return

    if (thinking || status !== "ongoing") return
    if (game.turn() !== playerColor) return

    if (selected === square) { clearSelection(); return }

    if (selected && moveSquares[square]) {
      executeMove(selected, square)
      return
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const moves = game.moves({ square: square as any, verbose: true })
    if (moves.length > 0) {
      setSelected(square)
      const highlights: Record<string, React.CSSProperties> = {}
      highlights[square] = { backgroundColor: "rgba(0,217,187,0.35)" }
      moves.forEach(m => {
        highlights[m.to] = {
          background: "radial-gradient(circle, rgba(0,217,187,0.45) 30%, transparent 70%)",
          borderRadius: "50%",
        }
      })
      setMoveSquares(highlights)
    } else {
      clearSelection()
    }
  }

  function resetGame() {
    setGame(new Chess())
    setStatus("ongoing")
    setLastMove(null)
    setMoveHistory([])
    setThinking(false)
    clearSelection()
  }

  const turn    = game.turn() === "w" ? "White" : "Black"
  const isCheck = game.inCheck()

  // Build square styles: last move + selected highlights
  const squareStyles: Record<string, React.CSSProperties> = {
    ...(lastMove ? {
      [lastMove.from]: { backgroundColor: "rgba(0,217,187,0.18)" },
      [lastMove.to]:   { backgroundColor: "rgba(0,217,187,0.32)" },
    } : {}),
    ...moveSquares,
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
      {/* Board */}
      <div className="relative">
        <div
          className="rounded-xl overflow-hidden"
          style={{ boxShadow: "0 0 40px rgba(0,0,0,0.6), 0 0 1px #2a2a50" }}
        >
          <Chessboard
            options={{
              position: game.fen(),
              onPieceDrop: onDrop,
              onSquareClick,
              boardOrientation: orientation,
              darkSquareStyle:  { backgroundColor: "#1a1a35" },
              lightSquareStyle: { backgroundColor: "#252550" },
              boardStyle:       { borderRadius: "8px" },
              squareStyles,
            }}
          />
        </div>
        {thinking && (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-bg/30 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-teal font-mono text-sm">
              <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <Brain size={16} />
              </motion.span>
              AI thinking...
            </div>
          </div>
        )}
      </div>

      {/* Side panel */}
      <div className="w-full lg:w-64 space-y-4">
        {/* Status */}
        <div className="p-4 rounded-xl border border-border bg-surface space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-faint uppercase tracking-wider">Status</span>
            <AnimatePresence>
              {isCheck && status === "ongoing" && (
                <motion.span
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="font-mono text-xs text-mk-red px-2 py-0.5 rounded border border-mk-red/40 bg-mk-red/10"
                >
                  CHECK
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          {status === "ongoing" && (
            <p className="font-mono text-sm text-text">
              <span className="text-teal">{turn}</span> to move
              {game.turn() !== playerColor && <span className="text-faint ml-1">(AI)</span>}
            </p>
          )}
          {status !== "ongoing" && (
            <p className="font-mono text-sm text-mk-amber font-bold">
              {status === "checkmate" && `${turn === "White" ? "Black" : "White"} wins!`}
              {status === "draw"      && "Draw!"}
              {status === "stalemate" && "Stalemate!"}
            </p>
          )}
          <p className="font-mono text-[10px] text-faint">
            You play as <span className="capitalize" style={{ color: orientation === "white" ? "#f0ede8" : "#1a1a1a", textShadow: orientation === "white" ? "0 0 6px #ffffffaa" : "none", background: orientation === "white" ? "transparent" : "#e2e8f0", padding: orientation === "white" ? "0" : "0 3px", borderRadius: "2px" }}>{orientation}</span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-2">
          <button
            onClick={resetGame}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-muted hover:text-teal hover:border-teal/40 font-mono text-xs transition-all"
          >
            <RotateCcw size={13} /> New Game
          </button>
          <button
            onClick={() => { clearSelection(); setOrientation(o => o === "white" ? "black" : "white") }}
            className="w-full py-2.5 rounded-lg border border-border text-muted hover:text-mk-purple hover:border-mk-purple/40 font-mono text-xs transition-all"
          >
            ⇅ Flip Board
          </button>
        </div>

        <div className="p-3 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[10px] text-faint uppercase tracking-wider mb-2">How to play</p>
          <p className="font-mono text-xs text-muted leading-relaxed">
            Drag pieces or click to select then click to move. Highlighted dots show valid moves.
          </p>
        </div>

        {/* Move history */}
        {moveHistory.length > 0 && (
          <div className="p-4 rounded-xl border border-border bg-surface max-h-48 overflow-y-auto">
            <p className="font-mono text-[10px] text-faint uppercase tracking-wider mb-3">Move History</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {moveHistory.map((move, i) => (
                <span key={i} className="font-mono text-xs text-muted">
                  {i % 2 === 0 && <span className="text-faint mr-1">{Math.floor(i / 2) + 1}.</span>}
                  {move}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
