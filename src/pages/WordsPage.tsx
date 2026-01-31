import { Heading, Stack, Text, useDisclosure, useToast } from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import wordsData from '../data/words.json'
import type { Word } from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import PullToRefresh from '../components/common/PullToRefresh'
import WordDeck from '../components/word/WordDeck'
import WordDetailDrawer from '../components/word/WordDetailDrawer'
import VirtualList from '../components/common/VirtualList'

export default function WordsPage() {
  const [words, setWords] = useState<Word[]>(wordsData)
  const [favorites, setFavorites] = useLocalStorage<string[]>('ll-favorites', [])
  const [detailWord, setDetailWord] = useState<Word | null>(null)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const toast = useToast()

  const onToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    )
  }

  const onLongPress = (word: Word) => {
    setDetailWord(word)
    onOpen()
  }

  const onRefresh = async () => {
    // Simulate pulling new content
    setWords((prev) => [...prev].sort(() => Math.random() - 0.5))
    toast({ title: 'New words loaded', status: 'success' })
  }

  const listHeight = 280
  const rowHeight = 64

  const listWords = useMemo(() => words, [words])

  return (
    <PullToRefresh onRefresh={onRefresh}>
      <Stack spacing={5}>
        <Heading size="md">Word Learning</Heading>
        <WordDeck
          words={words}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onLongPress={onLongPress}
        />

        <Text fontWeight="bold">All Words</Text>
        <VirtualList
          items={listWords}
          itemHeight={rowHeight}
          height={listHeight}
          renderItem={(item) => (
            <Stack
              key={item.id}
              direction="row"
              align="center"
              justify="space-between"
              bg="white"
              p={3}
              borderRadius="md"
              boxShadow="sm"
            >
              <Text fontWeight="bold">{item.word}</Text>
              <Text color="gray.500">{item.meaning}</Text>
            </Stack>
          )}
        />
      </Stack>

      <WordDetailDrawer isOpen={isOpen} onClose={onClose} word={detailWord} />
    </PullToRefresh>
  )
}
