function formatMs(ms) {
  return (ms / 1000).toFixed(2) + 's'
}

function getRating(ms) {
  if (ms <= 45000) return { label: 'Gold',   color: 'text-yellow-400' }
  if (ms <= 90000) return { label: 'Silver', color: 'text-slate-300'  }
  return                  { label: 'Bronze', color: 'text-amber-600'  }
}

export default function GameOverScreen({ playerName, totalTimeMs, topic, skips = 0, penaltyMs = 0, submitting, onPlayAgain }) {
  const rating = getRating(totalTimeMs)

  return (
    <div className="flex flex-col items-center justify-center h-full py-12 px-6 fade-in">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#fff0f2] mb-1 text-center">
        Nice work, {playerName}!
      </h1>
      <p className="text-[#ffb3ba] text-sm mb-10 text-center">
        You finished all 10 questions on{' '}
        <span className="font-semibold text-[#fff0f2]">{topic}</span>.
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
