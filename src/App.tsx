import { Button, HStack, Spinner, Text, VStack } from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import { useAuth } from './auth/AuthContext'
import AppLayout from './components/layout/AppLayout'
import AuthPage from './pages/AuthPage'
import WordsPage from './pages/WordsPage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'

export default function App() {
  const { user, loading, logout } = useAuth()
  const [active, setActive] = useState<'words' | 'quiz' | 'progress'>('words')

  const header = useMemo(() => {
    if (!user) return null
    return (
      <HStack justify="space-between" mb={2} bg="white" p={3} borderRadius="lg" boxShadow="sm">
        <VStack align="start" spacing={0}>
          <Text fontSize="sm" color="gray.500">
            Signed in as
          </Text>
          <Text fontWeight="bold">{user.name}</Text>
        </VStack>
        <Button variant="outline" size="sm" onClick={logout}>
          Logout
        </Button>
      </HStack>
    )
  }, [user, logout])

  if (loading) {
    return (
      <VStack minH="100vh" justify="center" bg="gray.50">
        <Spinner size="xl" />
      </VStack>
    )
  }

  if (!user) {
    return <AuthPage />
  }

  return (
    <AppLayout header={header} active={active} onChange={setActive}>
      {active === 'words' && <WordsPage />}
      {active === 'quiz' && <QuizPage />}
      {active === 'progress' && <ProgressPage />}
    </AppLayout>
  )
}
