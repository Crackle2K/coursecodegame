import { useState } from 'react'
import { validatePlayerName } from '../lib/nameValidator'
import { TOPICS } from '../data/trivia'

const TOPIC_META = {
  'Computer Science': { label: 'Computer Science', desc: 'Protocols, data structures, binary & tech' },
  'NBA':              { label: 'NBA',              desc: 'Legends, records, teams & basketball rules' },
  'Geography':        { label: 'Geography',        desc: 'Countries, capitals, borders & landmarks' },
}

export default function StartScreen({ playerName, setPlayerName, onStart }) {
  const [selectedTopic, setSelectedTopic] = useState(null)
  const validation = validatePlayerName(playerName)
  const canStart = validation.isValid && selectedTopic !== null

  function handleStart() {
    if (canStart) onStart(playerName.trim(), selectedTopic)
  }

  return (
    <div className="flex flex-col items-center justify-center h-full py-12 px-6 fade-in">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#fff0f2] mb-2 text-center">
        Braindash
      </h1>
      <p className="text-[#ffb3ba] text-sm mb-12 text-center">
        Answer 10 trivia questions as fast as you can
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

      {/* Topic selector */}
      <div className="w-full max-w-sm mb-12">
        <label className="block text-xs font-semibold text-[#e88d97] uppercase tracking-widest mb-3">
          Topic
        </label>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map(topic => {
            const m = TOPIC_META[topic]
            const isSelected = selectedTopic === topic
            return (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`flex-auto py-2.5 px-2 rounded-full text-sm font-bold transition-all duration-150 cursor-pointer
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
          {selectedTopic ? TOPIC_META[selectedTopic].desc : 'Pick a topic to begin'}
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
