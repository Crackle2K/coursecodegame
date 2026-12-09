import { useState, useRef, useCallback } from 'react'
import { getQuestionsByTopic, shuffle } from '../data/trivia'
import { sanitizePlayerName } from '../lib/nameValidator'
import { supabase } from '../lib/supabase'

const QUESTIONS_PER_GAME = 10
export const SKIP_PENALTY_MS = 10000

function normalizeAnswer(str) {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
}

export function useGame() {
  const [phase, setPhase] = useState('start') // 'start' | 'playing' | 'over'
  const [playerName, setPlayerName] = useState('')
  const [topic, setTopic] = useState(null)
  const [questions, setQuestions] = useState([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [shake, setShake] = useState(false)
  const [penaltyMs, setPenaltyMs] = useState(0)
  const [skips, setSkips] = useState(0)
  const [lastSkipped, setLastSkipped] = useState(null)
  const [totalTimeMs, setTotalTimeMs] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const startTimeRef = useRef(null)

  const startGame = useCallback((name, selectedTopic) => {
    const pool = getQuestionsByTopic(selectedTopic)
    const selected = shuffle(pool).slice(0, QUESTIONS_PER_GAME)
    setQuestions(selected)
    setPlayerName(name)
    setTopic(selectedTopic)
    setQuestionIndex(0)
    setAnswer('')
    setShake(false)
    setPenaltyMs(0)
    setSkips(0)
    setLastSkipped(null)
    setTotalTimeMs(0)
    startTimeRef.current = Date.now()
    setPhase('playing')
  }, [])

  const advanceQuestion = useCallback((nextPenaltyMs) => {
    const nextIndex = questionIndex + 1
    setAnswer('')

    if (nextIndex >= QUESTIONS_PER_GAME) {
      const elapsed = (Date.now() - startTimeRef.current) + nextPenaltyMs
      setTotalTimeMs(elapsed)
      setPhase('over')
      pushScore(playerName, elapsed, topic)
    } else {
      setQuestionIndex(nextIndex)
    }
  }, [questionIndex, playerName, topic])

  const submitAnswer = useCallback(() => {
    const current = questions[questionIndex]
    if (!current) return

    const normalizedInput = normalizeAnswer(answer)
    const accepted = [current.answer, ...(current.aliases ?? [])].map(normalizeAnswer)
    const isCorrect = normalizedInput.length > 0 && accepted.includes(normalizedInput)

    if (!isCorrect) {
      setShake(true)
      setTimeout(() => setShake(false), 400)
      return
    }

    advanceQuestion(penaltyMs)
  }, [answer, questions, questionIndex, penaltyMs, advanceQuestion])

  const skipQuestion = useCallback(() => {
    const current = questions[questionIndex]
    if (!current) return

    const nextPenaltyMs = penaltyMs + SKIP_PENALTY_MS
    setPenaltyMs(nextPenaltyMs)
    setSkips(s => s + 1)
    setLastSkipped({ answer: current.answer, question: current.question, id: questionIndex })
    advanceQuestion(nextPenaltyMs)
  }, [questions, questionIndex, penaltyMs, advanceQuestion])

  async function pushScore(name, timeMs, selectedTopic) {
    if (!supabase) return
    setSubmitting(true)
    try {
      // Sanitize the name before saving (server-side safety)
      const cleanName = sanitizePlayerName(name)
      await supabase.from('leaderboard').insert({
        player_name: cleanName,
        time_ms: timeMs,
        difficulty: selectedTopic,
      })
    } catch (err) {
      console.error('Failed to save score:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const playAgain = useCallback(() => {
    setPhase('start')
    setAnswer('')
    setTopic(null)
    setPenaltyMs(0)
    setSkips(0)
    setLastSkipped(null)
  }, [])

  const currentQuestion = questions[questionIndex] ?? null

  return {
    phase,
    playerName,
    setPlayerName,
    topic,
    currentQuestion,
    questionIndex,
    totalQuestions: QUESTIONS_PER_GAME,
    answer,
    setAnswer,
    shake,
    penaltyMs,
    skips,
    lastSkipped,
    totalTimeMs,
    submitting,
    startGame,
    submitAnswer,
    skipQuestion,
    playAgain,
  }
}
