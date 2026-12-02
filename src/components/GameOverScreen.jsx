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

export default function GameOverScreen({ playerName, totalTimeMs, difficulty, skips = 0, penaltyMs = 0, submitting, onPlayAgain }) {
  const rating = getRating(totalTimeMs, difficulty)

  return (
    <div className="flex flex-col items-center justify-center h-full py-12 px-6 fade-in">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#fff0f2] mb-1 text-center">
        Nice work, {playerName}!
      </h1>
      <p className="text-[#ffb3ba] text-sm mb-10 text-center">
        You finished all 10 courses on{' '}
        <span className={`font-semibold ${DIFF_TEXT[difficulty]}`}>{difficulty}</span> mode.
      </p>

      {/* Open time readout */}
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-widest text-[#e88d97] mb-2 font-semibold">Total Time</p>
        <p className="text-6xl font-extrabold text-[#fff0f2] mb-2 tabular-nums">{formatMs(totalTimeMs)}</p>
        <span className={`text-base font-bold ${rating.color}`}>{rating.label} Rating</span>
        {skips > 0 && (
          <p className="text-xs text-[#fde68a] mt-2">
            Includes +{Math.round(penaltyMs / 1000)}s penalty ({skips} {skips === 1 ? 'skip' : 'skips'})
          </p>
        )}
      </div>

      {submitting && (
        <p className="text-xs text-[#e88d97] mb-4 animate-pulse">Saving your score...</p>
      )}

      <button
        onClick={onPlayAgain}
        className="w-full max-w-xs py-3.5 rounded-full bg-[#c9182b] hover:bg-[#e63946] text-[#fff0f2] font-bold text-lg transition-colors duration-150 cursor-pointer shadow-lg"
      >
        Play Again
      </button>
    </div>
  )
}
