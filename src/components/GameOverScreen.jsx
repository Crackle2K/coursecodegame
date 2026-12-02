function formatMs(ms) {
  return (ms / 1000).toFixed(2) + 's'
}

function getRating(ms, difficulty) {
  const thresholds = {
    Easy:   [30000, 60000],
    Medium: [45000, 90000],
    Hard:   [60000, 120000],
  }
  const [gold, silver] = thresholds[difficulty] ?? [60000, 120000]
  if (ms <= gold)   return { label: 'Gold',   color: 'text-yellow-400' }
  if (ms <= silver) return { label: 'Silver', color: 'text-slate-300'  }
  return                   { label: 'Bronze', color: 'text-amber-600'  }
}

const DIFF_TEXT = {
  Easy:   'text-[#ffb3ba]',
  Medium: 'text-[#ffb3ba]',
  Hard:   'text-[#fff0f2]',
}

export default function GameOverScreen({ playerName, totalTimeMs, difficulty, submitting, onPlayAgain }) {
  const rating = getRating(totalTimeMs, difficulty)

  return (
    <div className="flex flex-col items-center justify-center h-full py-12 px-6 fade-in">
      <h1 className="text-3xl font-extrabold text-[#fff0f2] mb-1">Nice work, {playerName}!</h1>
      <p className="text-[#ffb3ba] text-sm mb-8">
        You finished all 10 courses on{' '}
        <span className={`font-semibold ${DIFF_TEXT[difficulty]}`}>{difficulty}</span> mode.
      </p>

      {/* Time card */}
      <div className="w-full max-w-sm bg-[#52101b] border border-[#8a1c2d] rounded-2xl p-8 text-center mb-6 shadow-md">
        <p className="text-xs uppercase tracking-widest text-[#e88d97] mb-3 font-semibold">Total Time</p>
        <p className="text-5xl font-extrabold text-[#fff0f2] mb-3 tabular-nums">{formatMs(totalTimeMs)}</p>
        <span className={`text-sm font-bold ${rating.color}`}>{rating.label} Rating</span>
      </div>

      {submitting && (
        <p className="text-xs text-[#e88d97] mb-4 animate-pulse">Saving your score...</p>
      )}

      <button
        onClick={onPlayAgain}
        className="w-full max-w-sm py-4 rounded-xl bg-[#c9182b] hover:bg-[#e63946] text-[#fff0f2] font-bold text-lg transition-colors duration-150 cursor-pointer"
      >
        Play Again
      </button>
    </div>
  )
}
