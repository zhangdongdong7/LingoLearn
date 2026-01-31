import { Heading, Stack, Text } from '@chakra-ui/react'
import progressData from '../data/progress.json'
import type { LocalProgress, ProgressData } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import StatsCards from '../components/progress/StatsCards'
import ProgressChart from '../components/progress/ProgressChart'
import AchievementBadges from '../components/progress/AchievementBadges'
import AchievementList from '../components/progress/AchievementList'

const defaultProgress: LocalProgress = {
  totalAnswered: 0,
  correctAnswered: 0,
  streakDays: 0,
  lastStudyDate: ''
}

export default function ProgressPage() {
  const [local] = useLocalStorage<LocalProgress>('ll-progress', defaultProgress)
  const data = progressData as ProgressData

  const accuracy =
    local.totalAnswered > 0 ? local.correctAnswered / local.totalAnswered : data.stats.accuracy

  return (
    <Stack spacing={5}>
      <Heading size="md">Learning Progress</Heading>
      <StatsCards
        streakDays={Math.max(data.stats.streakDays, local.streakDays)}
        vocabCount={data.stats.vocabCount}
        accuracy={accuracy}
        minutesWeek={data.stats.minutesWeek}
      />
      <ProgressChart labels={data.chart.labels} values={data.chart.values} />
      <Text fontWeight="bold">Badges</Text>
      <AchievementBadges badges={data.badges} />
      <Text fontWeight="bold">All Achievements</Text>
      <AchievementList badges={data.badges} />
    </Stack>
  )
}
