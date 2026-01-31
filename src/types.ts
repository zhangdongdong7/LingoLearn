export type Word = {
  id: string
  word: string
  phonetic: string
  meaning: string
  example: string
  image?: string
  audioText?: string
  level: 'A1' | 'A2' | 'B1' | 'B2'
  tags: string[]
  details: {
    synonyms: string[]
    note: string
  }
}

export type QuizType = 'choice' | 'fill' | 'listening' | 'sort'

export type QuizQuestion = {
  id: string
  type: QuizType
  prompt: string
  options?: string[]
  answer: string | string[]
  audioText?: string
  items?: string[]
  hint?: string
}

export type ProgressData = {
  stats: {
    streakDays: number
    vocabCount: number
    accuracy: number
    minutesWeek: number
  }
  chart: {
    labels: string[]
    values: number[]
  }
  badges: {
    id: string
    title: string
    desc: string
    earned: boolean
  }[]
}

export type LocalProgress = {
  totalAnswered: number
  correctAnswered: number
  streakDays: number
  lastStudyDate: string
}
