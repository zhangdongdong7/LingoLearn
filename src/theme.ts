import { extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: 'gray.50',
        color: 'gray.800'
      }
    }
  },
  fonts: {
    heading: `'Inter', system-ui, -apple-system, sans-serif`,
    body: `'Inter', system-ui, -apple-system, sans-serif`
  },
  radii: {
    md: '14px',
    lg: '18px'
  },
  components: {
    Button: {
      defaultProps: {
        size: 'lg'
      }
    }
  }
})

export default theme
