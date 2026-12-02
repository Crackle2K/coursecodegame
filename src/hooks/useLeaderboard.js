import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { TOPICS } from '../data/trivia'

export function useLeaderboard() {
  const [tab, setTab] = useState(TOPICS[0])
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchLeaderboard = useCallback(async (topic) => {
    if (!supabase) {
      setError('Supabase not configured')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const { data, error: sbErr } = await supabase
        .from('leaderboard')
        .select('id, player_name, time_ms, created_at')
        .eq('difficulty', topic)
        .order('time_ms', { ascending: true })
        .limit(10)

      if (sbErr) throw sbErr
      setRows(data ?? [])
    } catch (err) {
      setError(err.message ?? 'Failed to load leaderboard')
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLeaderboard(tab)
  }, [tab, fetchLeaderboard])

  const refresh = useCallback(() => fetchLeaderboard(tab), [tab, fetchLeaderboard])

  return { tab, setTab, rows, loading, error, refresh }
}
