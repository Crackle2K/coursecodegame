import { useState } from 'react'
import { validatePlayerName } from '../lib/nameValidator'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

const DIFF_META = {
  Easy:   { label: 'Easy',   desc: 'Core Grade 9–12 courses' },
  Medium: { label: 'Medium', desc: 'Common electives, tech & Grade 11 core' },
  Hard:   { label: 'Hard',   desc: 'Upper-year & specialized electives' },
}

export default function StartScreen({ playerName, setPlayerName, onStart }) {
  const [selectedDiff, setSelectedDiff] = useState(null)
  const validation = validatePlayerName(playerName)
  const canStart = validation.isValid && selectedDiff !== null

  function handleStart() {
    if (canStart) onStart(playerName.trim(), selectedDiff)
  }

  return (
    <div className="flex flex-col items-center justify-center h-full py-12 px-6 fade-in">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#fff0f2] mb-2 text-center">
        Course Code Game
      </h1>
      <p className="text-[#ffb3ba] text-sm mb-12 text-center">
        Guess 10 Ontario course codes as fast as you can
      </p>

      {/* Name input */}
      <div className="w-full max-w-sm mb-10">
        <label className="block text-xs font-semibold text-[#e88d97] uppercase tracking-widest mb-2">
          Your name
        </label>
        <input
          type="text"
          value={playerName}
          onChange={e => setPlayerName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleStart()}
          placeholder="e.g. Alex"
          maxLength={30}
          className={`w-full bg-transparent border-b-2 px-1 py-2.5 text-lg text-[#fff0f2] placeholder-[#d97b86]/60 focus:outline-none transition ${
            !validation.isValid && playerName.length > 0
              ? 'border-[#fbbf24]'
              : 'border-[#8a1c2d] focus:border-[#e63946]'
          }`}
        />
        {!validation.isValid && playerName.length > 0 && (
          <p className="text-xs text-[#fde68a] mt-2">{validation.message}</p>
        )}
      </div>

      {/* Difficulty selector */}
      <div className="w-full max-w-sm mb-12">
        <label className="block text-xs font-semibold text-[#e88d97] uppercase tracking-widest mb-3">
          Difficulty
        </label>
        <div className="flex items-center gap-2">
          {DIFFICULTIES.map(diff => {
            const m = DIFF_META[diff]
            const isSelected = selectedDiff === diff
            return (
              <button
                key={diff}
                onClick={() => setSelectedDiff(diff)}
                className={`flex-1 py-2.5 px-3 rounded-full text-sm font-bold transition-all duration-150 cursor-pointer
                  ${isSelected
                    ? 'bg-[#c9182b] text-[#fff0f2] shadow-md'
                    : 'text-[#ffb3ba] hover:text-[#fff0f2] hover:bg-[#52101b]/60'
                  }`}
              >
                {m.label}
              </button>
            )
          })}
        </div>
        <p className="text-xs text-[#e88d97] mt-3 min-h-[1rem] text-center">
          {selectedDiff ? DIFF_META[selectedDiff].desc : 'Pick a difficulty to begin'}
        </p>
      </div>

      {/* Start button */}
      <button
        onClick={handleStart}
        disabled={!canStart}
        className={`w-full max-w-sm py-3.5 rounded-full font-bold text-lg transition-all duration-150
          ${canStart
            ? 'bg-[#c9182b] hover:bg-[#e63946] text-[#fff0f2] shadow-lg cursor-pointer'
            : 'bg-[#52101b]/50 text-[#e88d97]/60 cursor-not-allowed'
          }`}
      >
        Start Game
      </button>
    </div>
  )
}
