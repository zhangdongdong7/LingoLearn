import { SimpleGrid, Stat, StatLabel, StatNumber } from '@chakra-ui/react'
import { memo } from 'react'

type Props = {
  streakDays: number
  vocabCount: number
  accuracy: number
  minutesWeek: number
}

function StatsCards({ streakDays, vocabCount, accuracy, minutesWeek }: Props) {
  return (
    <SimpleGrid columns={2} spacing={3}>
      {/* Summary stats cards */}
      <Stat bg="white" p={4} borderRadius="lg" boxShadow="sm">
        <StatLabel>Streak</StatLabel>
        <StatNumber>{streakDays} days</StatNumber>
      </Stat>
      <Stat bg="white" p={4} borderRadius="lg" boxShadow="sm">
        <StatLabel>Vocab</StatLabel>
        <StatNumber>{vocabCount}</StatNumber>
      </Stat>
      <Stat bg="white" p={4} borderRadius="lg" boxShadow="sm">
        <StatLabel>Accuracy</StatLabel>
        <StatNumber>{Math.round(accuracy * 100)}%</StatNumber>
      </Stat>
      <Stat bg="white" p={4} borderRadius="lg" boxShadow="sm">
        <StatLabel>Minutes</StatLabel>
        <StatNumber>{minutesWeek}</StatNumber>
      </Stat>
    </SimpleGrid>
  )
}

export default memo(StatsCards)
