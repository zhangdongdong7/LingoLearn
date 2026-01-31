import { Box, Button, HStack, IconButton, Image, Stack, Tag, Text } from '@chakra-ui/react'
import { TriangleUpIcon, StarIcon } from '@chakra-ui/icons'
import { memo, useRef, useState } from 'react'
import type { Word } from '../../types'
import { useSpeech } from '../../hooks/useSpeech'

type Props = {
  word: Word
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  onLongPress: (word: Word) => void
}

function WordCard({ word, isFavorite, onToggleFavorite, onLongPress }: Props) {
  const { speak } = useSpeech()
  const [flipped, setFlipped] = useState(false)
  const pressTimer = useRef<number | null>(null)
  const didLongPress = useRef(false)

  // Long-press to show detail drawer
  const startPress = () => {
    didLongPress.current = false
    pressTimer.current = window.setTimeout(() => {
      didLongPress.current = true
      onLongPress(word)
    }, 450)
  }

  const endPress = () => {
    if (pressTimer.current) window.clearTimeout(pressTimer.current)
  }

  const handleClick = () => {
    if (didLongPress.current) return
    setFlipped((v) => !v)
  }

  return (
    <Box
      onPointerDown={startPress}
      onPointerUp={endPress}
      onPointerLeave={endPress}
      onContextMenu={(e) => e.preventDefault()}
      sx={{
        perspective: '1000px',
        WebkitPerspective: '1000px'
      }}
    >
      <Box
        h="360px"
        bg="white"
        borderRadius="lg"
        boxShadow="md"
        transition="transform 0.5s"
        transform={flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'}
        position="relative"
        onClick={handleClick}
        sx={{
          transformStyle: 'preserve-3d',
          WebkitTransformStyle: 'preserve-3d'
        }}
      >
        <Box
          position="absolute"
          inset={0}
          p={5}
          sx={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <Stack spacing={3}>
            <Text fontSize="3xl" fontWeight="bold">
              {word.word}
            </Text>
            <Text color="gray.500">{word.phonetic}</Text>
            <Tag w="fit-content">{word.level}</Tag>
            <Image
              src={word.image}
              alt={word.word}
              borderRadius="md"
              loading="lazy"
              h="160px"
              objectFit="cover"
            />
            <HStack>
              <IconButton
                aria-label="Pronounce"
                icon={<TriangleUpIcon />}
                onClick={(e) => {
                  e.stopPropagation()
                  speak(word.audioText ?? word.word)
                }}
              />
              <IconButton
                aria-label="Favorite"
                icon={<StarIcon />}
                colorScheme={isFavorite ? 'yellow' : 'gray'}
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleFavorite(word.id)
                }}
              />
              <Button variant="ghost" size="sm">
                Tap to flip
              </Button>
            </HStack>
          </Stack>
        </Box>

        <Box
          position="absolute"
          inset={0}
          transform="rotateY(180deg)"
          p={5}
          sx={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <Stack spacing={3}>
            <Text fontSize="xl" fontWeight="bold">
              {word.meaning}
            </Text>
            <Text color="gray.600">{word.example}</Text>
            <Tag w="fit-content">{word.tags.join(' / ')}</Tag>
            <Text fontSize="sm" color="gray.500">
              Long press for details
            </Text>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

export default memo(WordCard)
