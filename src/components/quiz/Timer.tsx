import { HStack, Text } from '@chakra-ui/react'
import { useEffect, useState } from 'react'

type Props = {
  seconds: number
  onTimeout: () => void
}

export default function Timer({ seconds, onTimeout }: Props) {
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    setLeft(seconds)
  }, [seconds])

  useEffect(() => {
    if (left <= 0) {
      onTimeout()
      return
    }
    const id = window.setInterval(() => setLeft((v) => v - 1), 1000)
    return () => window.clearInterval(id)
  }, [left, onTimeout])

  return (
    <HStack>
      <Text fontSize="sm" color="gray.600">
        Time
      </Text>
      <Text fontWeight="bold">{left}s</Text>
    </HStack>
  )
}
