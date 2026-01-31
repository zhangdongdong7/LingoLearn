import { Box, HStack, Text } from '@chakra-ui/react'
import VirtualList from '../common/VirtualList'

type Badge = {
  id: string
  title: string
  desc: string
  earned: boolean
}

type Props = {
  badges: Badge[]
}

export default function AchievementList({ badges }: Props) {
  return (
    <Box>
      {/* Virtualized list for long achievements */}
      <VirtualList
        items={badges}
        itemHeight={72}
        height={260}
        renderItem={(b) => (
          <HStack
            key={b.id}
            bg="white"
            p={3}
            borderRadius="lg"
            boxShadow="sm"
            justify="space-between"
          >
            <Box>
              <Text fontWeight="bold">{b.title}</Text>
              <Text fontSize="sm" color="gray.500">
                {b.desc}
              </Text>
            </Box>
            <Text color={b.earned ? 'green.500' : 'gray.400'}>
              {b.earned ? 'Earned' : 'Locked'}
            </Text>
          </HStack>
        )}
      />
    </Box>
  )
}
