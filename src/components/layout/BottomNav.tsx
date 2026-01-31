import { Box, HStack, IconButton, Text } from '@chakra-ui/react'
import { StarIcon, TimeIcon, InfoIcon } from '@chakra-ui/icons'

type Props = {
  active: 'words' | 'quiz' | 'progress'
  onChange: (tab: 'words' | 'quiz' | 'progress') => void
}

export default function BottomNav({ active, onChange }: Props) {
  return (
    <Box
      position="fixed"
      bottom="0"
      left="0"
      right="0"
      bg="white"
      borderTopWidth="1px"
      pb="calc(env(safe-area-inset-bottom) + 8px)"
      pt={2}
      zIndex={10}
    >
      <HStack justify="space-around">
        <IconButton
          aria-label="Words"
          icon={<StarIcon />}
          variant={active === 'words' ? 'solid' : 'ghost'}
          onClick={() => onChange('words')}
        />
        <IconButton
          aria-label="Quiz"
          icon={<TimeIcon />}
          variant={active === 'quiz' ? 'solid' : 'ghost'}
          onClick={() => onChange('quiz')}
        />
        <IconButton
          aria-label="Progress"
          icon={<InfoIcon />}
          variant={active === 'progress' ? 'solid' : 'ghost'}
          onClick={() => onChange('progress')}
        />
      </HStack>
      <Text fontSize="xs" textAlign="center" color="gray.400" mt={1}>
        LingoLearn
      </Text>
    </Box>
  )
}
