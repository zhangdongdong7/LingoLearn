import { HStack, Tag, Text } from '@chakra-ui/react'
import { memo } from 'react'

type Badge = {
  id: string
  title: string
  desc: string
  earned: boolean
}

type Props = {
  badges: Badge[]
}

function AchievementBadges({ badges }: Props) {
  return (
    <HStack wrap="wrap">
      {/* Compact badge chips */}
      {badges.map((b) => (
        <Tag
          key={b.id}
          colorScheme={b.earned ? 'green' : 'gray'}
          px={3}
          py={2}
          borderRadius="full"
        >
          <Text fontSize="sm">{b.title}</Text>
        </Tag>
      ))}
    </HStack>
  )
}

export default memo(AchievementBadges)
