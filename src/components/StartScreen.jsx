import { useState } from 'react'
import { validatePlayerName } from '../lib/nameValidator'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

const DIFF_META = {
  Easy:   { label: 'Easy',   desc: 'Core Grade 9–12 courses',    accent: 'border-[#e63946] text-[#ffb3ba]' },
  Medium: { label: 'Medium', desc: 'Arts, tech & social courses', accent: 'border-[#e63946] text-[#ffb3ba]' },
  Hard:   { label: 'Hard',   desc: 'Obscure & specialized codes', accent: 'border-[#ffb3ba] text-[#fff0f2]' },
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
      <h1 className="text-4xl font-extrabold tracking-tight text-[#fff0f2] mb-2">
        Course Code Game
      </h1>
      <p className="text-[#ffb3ba] text-sm mb-10">Ontario Edition · Guess 10 course codes as fast as you can</p>

      {/* Name input */}
      <div className="w-full max-w-sm mb-8">
        <label className="block text-xs font-semibold text-[#ffb3ba] uppercase tracking-widest mb-2">
          Your name
        </label>
        <input
          type="text"
          value={playerName}
          onChange={e => setPlayerName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleStart()}
          placeholder="e.g. Alex"
          maxLength={30}
          className={`w-full bg-[#52101b] border rounded-xl px-4 py-3 text-[#fff0f2] placeholder-[#d97b86] focus:outline-none focus:ring-2 transition ${
            !validation.isValid && playerName.length > 0
              ? 'border-[#fbbf24] focus:ring-[#fbbf24]'
              : 'border-[#8a1c2d] focus:ring-[#e63946]'
          }`}
        />
        {!validation.isValid && playerName.length > 0 && (
          <p className="text-xs text-[#fde68a] mt-2">{validation.message}</p>
        )}
      </div>

      {/* Difficulty selector */}
      <div className="w-full max-w-sm mb-10">
        <label className="block text-xs font-semibold text-[#ffb3ba] uppercase tracking-widest mb-3">
          Difficulty
        </label>
        <div className="flex flex-col gap-3">
          {DIFFICULTIES.map(diff => {
            const m = DIFF_META[diff]
            const isSelected = selectedDiff === diff
            return (
              <button
                key={diff}
                onClick={() => setSelectedDiff(diff)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border transition-all duration-150 cursor-pointer
                  ${isSelected
                    ? `bg-[#52101b] ${m.accent} shadow-lg`
                    : 'bg-[#52101b] border-[#8a1c2d] text-[#ffb3ba] hover:border-[#e63946]'
                  }`}
              >
                <div className="text-left flex-1">
                  <div className={`font-bold ${isSelected ? m.accent.split(' ')[1] : 'text-[#fff0f2]'}`}>{m.label}</div>
                  <div className="text-xs text-[#e88d97]">{m.desc}</div>
                </div>
                {isSelected && <span className="text-sm font-bold text-[#ffb3ba]">Selected</span>}
              </button>
            )
          })}
        </div>
      </div>

      {/* Start button */}
      <button
        onClick={handleStart}
        disabled={!canStart}
        className={`w-full max-w-sm py-4 rounded-xl font-bold text-lg transition-all duration-150
          ${canStart
            ? 'bg-[#c9182b] hover:bg-[#e63946] text-[#fff0f2] shadow-lg cursor-pointer'
            : 'bg-[#52101b] text-[#e88d97] border border-[#8a1c2d] cursor-not-allowed'
          }`}
      >
        Start Game
      </button>
    </div>
  )
}
