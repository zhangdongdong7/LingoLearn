import { Button, HStack, Input } from '@chakra-ui/react'
import { useState } from 'react'
import { useSpeech } from '../../hooks/useSpeech'

type Props = {
  audioText: string
  onAnswer: (value: string) => void
}

export default function ListeningQuestion({ audioText, onAnswer }: Props) {
  const { speak } = useSpeech()
  const [value, setValue] = useState('')

  return (
    <HStack>
      {/* Listening prompt with speech synthesis */}
      <Button onClick={() => speak(audioText)}>Play</Button>
      <Input
        placeholder="Type what you hear"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button onClick={() => onAnswer(value.trim())}>Submit</Button>
    </HStack>
  )
}
