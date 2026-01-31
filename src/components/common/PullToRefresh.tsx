import { Box, Spinner, Text, VStack } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { usePullToRefresh } from '../../hooks/usePullToRefresh'

type Props = {
  onRefresh: () => Promise<void>
  children: ReactNode
}

export default function PullToRefresh({ onRefresh, children }: Props) {
  const { pull, refreshing, onTouchStart, onTouchMove, onTouchEnd } =
    usePullToRefresh(onRefresh)

  return (
    <Box
      onTouchStart={(e) => onTouchStart(e.touches[0].clientY)}
      onTouchMove={(e) => onTouchMove(e.touches[0].clientY)}
      onTouchEnd={onTouchEnd}
      onPointerDown={(e) => onTouchStart(e.clientY)}
      onPointerMove={(e) => onTouchMove(e.clientY)}
      onPointerUp={onTouchEnd}
    >
      {/* Pull indicator */}
      <VStack h={pull} justify="center" spacing={1} transition="height 0.2s">
        {refreshing ? <Spinner /> : <Text fontSize="xs">Pull to refresh</Text>}
      </VStack>
      {children}
    </Box>
  )
}
