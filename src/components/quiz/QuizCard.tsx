import { Box, Stack, Text } from '@chakra-ui/react'
import type { QuizQuestion } from '../../types'
import ChoiceQuestion from './ChoiceQuestion'
import FillBlankQuestion from './FillBlankQuestion'
import ListeningQuestion from './ListeningQuestion'
import DragSortQuestion from './DragSortQuestion'

type Props = {
  question: QuizQuestion
  onAnswer: (value: string | string[]) => void
}

export default function QuizCard({ question, onAnswer }: Props) {
  return (
    <Box bg="white" borderRadius="lg" p={5} boxShadow="md">
      <Stack spacing={4}>
        <Text fontWeight="bold">{question.prompt}</Text>
        {question.hint && (
          <Text fontSize="sm" color="gray.500">
            Hint: {question.hint}
          </Text>
        )}
        {question.type === 'choice' && question.options && (
          <ChoiceQuestion options={question.options} onAnswer={onAnswer} />
        )}
        {question.type === 'fill' && <FillBlankQuestion onAnswer={onAnswer} />}
        {question.type === 'listening' && question.audioText && (
          <ListeningQuestion audioText={question.audioText} onAnswer={onAnswer} />
        )}
        {question.type === 'sort' && question.items && (
          <DragSortQuestion items={question.items} onAnswer={onAnswer} />
        )}
      </Stack>
    </Box>
  )
}
