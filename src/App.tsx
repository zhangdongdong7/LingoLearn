import { useState } from 'react'
import AppLayout from './components/layout/AppLayout'
import WordsPage from './pages/WordsPage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'

export default function App() {
  const [active, setActive] = useState<'words' | 'quiz' | 'progress'>('words')

  return (
    <AppLayout active={active} onChange={setActive}>
      {active === 'words' && <WordsPage />}
      {active === 'quiz' && <QuizPage />}
      {active === 'progress' && <ProgressPage />}
    </AppLayout>
  )
}
