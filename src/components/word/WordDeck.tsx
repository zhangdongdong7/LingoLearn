import { Box, HStack, IconButton, Text } from '@chakra-ui/react'
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons'
import { memo, useMemo, useRef, useState } from 'react'
import type { Word } from '../../types'
import WordCard from './WordCard'

type Props = {
  words: Word[]
  favorites: string[]
  onToggleFavorite: (id: string) => void
  onLongPress: (word: Word) => void
}

function WordDeck({ words, favorites, onToggleFavorite, onLongPress }: Props) {
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const startX = useRef<number | null>(null)

  const current = useMemo(() => words[index], [index, words])

  const next = () => setIndex((v) => (v + 1) % words.length)
  const prev = () => setIndex((v) => (v - 1 + words.length) % words.length)

  // Swipe gesture to switch cards
  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (startX.current === null) return
    setDragX(e.clientX - startX.current)
  }

  const onPointerUp = () => {
    if (dragX > 80) prev()
    if (dragX < -80) next()
    setDragX(0)
    startX.current = null
  }

  return (
    <Box>
      <HStack justify="space-between" mb={3}>
        <Text fontWeight="bold">
          Card {index + 1} / {words.length}
        </Text>
        <HStack>
          <IconButton aria-label="Prev" icon={<ChevronLeftIcon />} onClick={prev} />
          <IconButton aria-label="Next" icon={<ChevronRightIcon />} onClick={next} />
        </HStack>
      </HStack>
      <Box
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        transform={`translateX(${dragX}px)`}
        transition={startX.current ? 'none' : 'transform 0.2s'}
      >
        {current && (
          <WordCard
            word={current}
            isFavorite={favorites.includes(current.id)}
            onToggleFavorite={onToggleFavorite}
            onLongPress={onLongPress}
          />
        )}
      </Box>
    </Box>
  )
}

export default memo(WordDeck)
