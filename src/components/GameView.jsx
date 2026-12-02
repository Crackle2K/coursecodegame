import { useState, useRef, useEffect } from 'react'
import { SKIP_PENALTY_MS } from '../hooks/useGame'

const DIFF_COLORS = {
  Easy:   'text-[#ffb3ba]',
  Medium: 'text-[#ffb3ba]',
  Hard:   'text-[#fff0f2]',
}

function useElapsedTimer() {
  const [elapsed, setElapsed] = useState(0)
  const startRef = useRef(Date.now())
  const rafRef = useRef(null)

  useEffect(() => {
    const tick = () => {
      setElapsed(Date.now() - startRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return elapsed
}

function formatMs(ms) {
  const s = Math.floor(ms / 1000)
  const centis = Math.floor((ms % 1000) / 10)
  return `${s}.${String(centis).padStart(2, '0')}s`
}

export default function GameView({
  currentCourse,
  questionIndex,
  totalQuestions,
  difficulty,
  answer,
  setAnswer,
  shake,
  penaltyMs,
  skips,
  lastSkipped,
  submitAnswer,
  skipQuestion,
}) {
  const inputRef = useRef(null)
  const elapsed = useElapsedTimer()
  const [visibleSkip, setVisibleSkip] = useState(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [questionIndex])

  useEffect(() => {
    if (!lastSkipped) return
    setVisibleSkip(lastSkipped)
    const timer = setTimeout(() => setVisibleSkip(null), 3500)
    return () => clearTimeout(timer)
  }, [lastSkipped])

  function handleKeyDown(e) {
    if (e.key === 'Enter') submitAnswer()
  }

  const progress = (questionIndex / totalQuestions) * 100
  const skipSeconds = SKIP_PENALTY_MS / 1000

  return (
    <div className="flex flex-col items-center justify-center h-full py-10 px-6 fade-in">
      {/* Top bar */}
      <div className="w-full max-w-lg flex items-center justify-between mb-4 text-sm">
        <span className={`text-xs font-bold uppercase tracking-wider ${DIFF_COLORS[difficulty]}`}>
          {difficulty}
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-[#fff0f2] text-lg font-bold tabular-nums">
            {formatMs(elapsed + penaltyMs)}
          </span>
          {skips > 0 && (
            <span className="text-xs text-[#fde68a]">
              (+{Math.round(penaltyMs / 1000)}s)
            </span>
          )}
        </div>
        <span className="text-[#e88d97] text-xs font-medium">
          {questionIndex + 1} / {totalQuestions}
        </span>
      </div>

      {/* Thin progress line */}
      <div className="w-full max-w-lg h-1 bg-[#52101b] rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-[#e63946] rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Skipped answer pop-out */}
      <div className="min-h-[2.5rem] mb-4 flex items-center justify-center">
        {visibleSkip && (
          <div
            key={visibleSkip.id}
            className="pop-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#24050a]/80 text-xs text-[#ffb3ba] shadow-lg"
          >
            <span className="text-[#e88d97]">Answer:</span>
            <span className="font-bold text-[#fde68a] tracking-wider">{visibleSkip.code}</span>
            <span className="text-[#e88d97]/80 truncate max-w-[14rem] hidden sm:inline">
              ({visibleSkip.name})
            </span>
          </div>
        )}
      </div>

      {/* Course name (open typography, no box) */}
      <div className="w-full max-w-lg mb-12 text-center fade-in">
        <p className="text-xs uppercase tracking-widest text-[#e88d97] mb-3 font-semibold">Course Name</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#fff0f2] leading-snug">{currentCourse?.name}</h2>
      </div>

      {/* Underline answer input */}
      <div className={`w-full max-w-xs mb-8 ${shake ? 'shake' : ''}`}>
        <input
          ref={inputRef}
          type="text"
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="TYPE CODE"
          maxLength={8}
          spellCheck={false}
          autoComplete="off"
          className="w-full bg-transparent border-b-2 border-[#8a1c2d] focus:border-[#e63946] px-2 py-3 text-center text-3xl font-bold uppercase tracking-widest text-[#fff0f2] placeholder-[#a83848]/60 focus:outline-none transition"
        />
      </div>

      {/* Actions: Submit + Skip */}
      <div className="w-full max-w-xs flex items-center gap-3">
        <button
          onClick={submitAnswer}
          className="flex-1 py-3 rounded-full bg-[#c9182b] hover:bg-[#e63946] text-[#fff0f2] font-bold transition-colors duration-150 cursor-pointer shadow-md"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={skipQuestion}
          className="px-5 py-3 rounded-full text-sm font-semibold text-[#ffb3ba] hover:text-[#fff0f2] hover:bg-[#52101b]/70 transition-colors duration-150 cursor-pointer"
        >
          Skip (+{skipSeconds}s)
        </button>
      </div>

      <p className="mt-5 text-xs text-[#e88d97]/80">Press Enter to submit · Case-insensitive</p>
    </div>
  )
}
