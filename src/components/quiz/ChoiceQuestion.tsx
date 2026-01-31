import { Radio, RadioGroup, Stack } from '@chakra-ui/react'

type Props = {
  options: string[]
  onAnswer: (value: string) => void
}

export default function ChoiceQuestion({ options, onAnswer }: Props) {
  return (
    <RadioGroup onChange={onAnswer}>
      <Stack spacing={3}>
        {/* Multiple choice options */}
        {options.map((opt) => (
          <Radio key={opt} value={opt}>
            {opt}
          </Radio>
        ))}
      </Stack>
    </RadioGroup>
  )
}
