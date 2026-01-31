import { Button, HStack, Input } from '@chakra-ui/react'
import { useState } from 'react'

type Props = {
  onAnswer: (value: string) => void
}

export default function FillBlankQuestion({ onAnswer }: Props) {
  const [value, setValue] = useState('')

  return (
    <HStack>
      {/* Fill-in-the-blank input */}
      <Input
        placeholder="Type your answer"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button onClick={() => onAnswer(value.trim())}>Submit</Button>
    </HStack>
  )
}
