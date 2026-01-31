import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Stack,
  Tag,
  Text
} from '@chakra-ui/react'
import type { Word } from '../../types'

type Props = {
  isOpen: boolean
  onClose: () => void
  word: Word | null
}

export default function WordDetailDrawer({ isOpen, onClose, word }: Props) {
  if (!word) return null

  return (
    <Drawer placement="bottom" isOpen={isOpen} onClose={onClose}>
      <DrawerOverlay />
      <DrawerContent borderTopRadius="lg">
        <DrawerHeader>{word.word}</DrawerHeader>
        <DrawerBody>
          <Stack spacing={3}>
            <Text>{word.meaning}</Text>
            <Text color="gray.600">{word.example}</Text>
            <Tag w="fit-content">{word.tags.join(' / ')}</Tag>
            <Text fontWeight="bold">Synonyms</Text>
            <Text>{word.details.synonyms.join(', ')}</Text>
            <Text fontWeight="bold">Note</Text>
            <Text>{word.details.note}</Text>
          </Stack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
