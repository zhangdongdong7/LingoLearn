import { Alert, AlertIcon, Heading, Stack, Text, useToast } from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import quizzesData from '../data/quizzes.json'
import type { LocalProgress, QuizQuestion } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import QuizCard from '../components/quiz/QuizCard'
import Timer from '../components/quiz/Timer'

const defaultProgress: LocalProgress = {
  totalAnswered: 0,
  correctAnswered: 0,
  streakDays: 0,
  lastStudyDate: ''
}

export default function QuizPage() {
  const [index, setIndex] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)
  const [progress, setProgress] = useLocalStorage<LocalProgress>(
    'll-progress',
    defaultProgress
  )
  const toast = useToast()

  const questions = useMemo(() => quizzesData as QuizQuestion[], [])
  const current = questions[index]

  // Real-time feedback and local progress tracking
  const handleAnswer = (value: string | string[]) => {
    const isCorrect = Array.isArray(current.answer)
      ? JSON.stringify(value) === JSON.stringify(current.answer)
      : String(value).toLowerCase() === String(current.answer).toLowerCase()

    setFeedback({
      ok: isCorrect,
      msg: isCorrect ? 'Correct!' : 'Try again'
    })

    setProgress((prev) => ({
      ...prev,
      totalAnswered: prev.totalAnswered + 1,
      correctAnswered: prev.correctAnswered + (isCorrect ? 1 : 0),
      streakDays: prev.streakDays + 1,
      lastStudyDate: new Date().toISOString().slice(0, 10)
    }))

    if (isCorrect) {
      setTimeout(() => {
        setFeedback(null)
        setIndex((v) => (v + 1) % questions.length)
      }, 600)
    }
  }

  const onTimeout = () => {
    toast({ title: 'Time is up', status: 'warning' })
    setIndex((v) => (v + 1) % questions.length)
  }

  return (
    <Stack spacing={5}>
      <Heading size="md">Practice Test</Heading>
      <Stack direction="row" justify="space-between" align="center">
        <Text>
          Question {index + 1} / {questions.length}
        </Text>
        <Timer seconds={25} onTimeout={onTimeout} />
      </Stack>

      <QuizCard question={current} onAnswer={handleAnswer} />

      {feedback && (
        <Alert status={feedback.ok ? 'success' : 'error'} borderRadius="md">
          <AlertIcon />
          {feedback.msg}
        </Alert>
      )}
    </Stack>
  )
}
