import { Box, Container } from '@chakra-ui/react'
import { ReactNode } from 'react'
import BottomNav from './BottomNav'

type Props = {
  children: ReactNode
  active: 'words' | 'quiz' | 'progress'
  onChange: (tab: 'words' | 'quiz' | 'progress') => void
  header?: ReactNode
}

export default function AppLayout({ children, active, onChange, header }: Props) {
  return (
    <Box minH="100vh" pb="76px" px={2} pt={2} bg="gray.50">
      <Container maxW="md">
        {header}
        {children}
      </Container>
      <BottomNav active={active} onChange={onChange} />
    </Box>
  )
}
