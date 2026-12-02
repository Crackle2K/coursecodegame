import { useEffect } from 'react'
import { useLeaderboard } from '../hooks/useLeaderboard'

const TABS = ['Easy', 'Medium', 'Hard']

const TAB_ACTIVE = {
  Easy:   'border-[#e63946] text-[#fff0f2]',
  Medium: 'border-[#e63946] text-[#fff0f2]',
  Hard:   'border-[#ffb3ba] text-[#fff0f2]',
}

function formatMs(ms) {
  return (ms / 1000).toFixed(2) + 's'
}

export default function Leaderboard({ refreshTrigger }) {
  const { tab, setTab, rows, loading, error, refresh } = useLeaderboard()

  useEffect(() => {
    if (refreshTrigger > 0) refresh()
  }, [refreshTrigger, refresh])

  return (
    <aside className="flex flex-col h-full bg-[#24050a]/70 lg:border-l border-[#8a1c2d]/40">
      {/* Header */}
      <div className="px-6 pt-6 pb-2">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-lg font-bold text-[#fff0f2]">Leaderboard</h2>
          <span className="text-xs text-[#e88d97]">Top 10</span>
        </div>

        {/* Underline Tabs */}
        <div className="flex gap-4 border-b border-[#8a1c2d]/40">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-2.5 text-xs font-semibold border-b-2 -mb-px transition-all duration-150 cursor-pointer
                ${tab === t
                  ? TAB_ACTIVE[t]
                  : 'border-transparent text-[#e88d97]/75 hover:text-[#ffb3ba]'
                }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Rows */}
      <div className="flex-1 overflow-y-auto px-6 py-2 divide-y divide-[#8a1c2d]/30">
        {loading && (
          <div className="flex items-center justify-center py-10">
            <div className="w-6 h-6 border-2 border-[#e63946] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-8 text-[#e88d97] text-xs">
            <p>Leaderboard unavailable</p>
            <p className="mt-1 text-[#ffb3ba]">{error}</p>
          </div>
        )}

        {!loading && !error && rows.length === 0 && (
          <div className="text-center py-10 text-[#e88d97] text-xs">
            <p>No scores yet for {tab}.</p>
            <p className="mt-1">Be the first!</p>
          </div>
        )}

        {!loading && !error && rows.map((row, i) => (
          <div
            key={row.id}
            className="flex items-center gap-3 py-3"
          >
            <span className="text-xs font-bold text-[#e88d97] w-5 text-left shrink-0 tabular-nums">
              {i + 1}.
            </span>
            <span className="flex-1 text-sm font-medium text-[#fff0f2] truncate">
              {row.player_name}
            </span>
            <span className="text-sm font-bold tabular-nums text-[#ffb3ba]">
              {formatMs(row.time_ms)}
            </span>
          </div>
        ))}
      </div>

      {/* Footer refresh */}
      <div className="px-6 py-3">
        <button
          onClick={refresh}
          disabled={loading}
          className="w-full text-xs text-[#e88d97]/80 hover:text-[#ffb3ba] transition py-1 cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>
    </aside>
  )
}
