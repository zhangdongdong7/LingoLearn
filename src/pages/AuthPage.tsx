import {
  Alert,
  AlertIcon,
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text
} from '@chakra-ui/react'
import { useState, type FormEvent } from 'react'
import { useAuth } from '../auth/AuthContext'

const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email)

export default function AuthPage() {
  const { register, login } = useAuth()
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [registerName, setRegisterName] = useState('')
  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [registerConfirm, setRegisterConfirm] = useState('')
  const [loginError, setLoginError] = useState<string | null>(null)
  const [registerError, setRegisterError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault()
    setLoginError(null)
    setSubmitting(true)
    const result = await login({ email: loginEmail, password: loginPassword })
    setSubmitting(false)
    if (!result.ok) setLoginError(result.message ?? 'Login failed')
  }

  const handleRegister = async (event: FormEvent) => {
    event.preventDefault()
    setRegisterError(null)
    if (!registerName || !registerEmail || !registerPassword || !registerConfirm) {
      setRegisterError('Please fill in all fields')
      return
    }
    if (!isValidEmail(registerEmail)) {
      setRegisterError('Please enter a valid email')
      return
    }
    if (registerPassword.length < 6) {
      setRegisterError('Password must be at least 6 characters')
      return
    }
    if (registerPassword !== registerConfirm) {
      setRegisterError('Passwords do not match')
      return
    }

    setSubmitting(true)
    const result = await register({
      name: registerName,
      email: registerEmail,
      password: registerPassword
    })
    setSubmitting(false)
    if (!result.ok) setRegisterError(result.message ?? 'Registration failed')
  }

  return (
    <Box minH="100vh" bg="gray.50" px={4} py={10}>
      <Stack spacing={6} maxW="md" mx="auto">
        <Stack spacing={2} textAlign="center">
          <Heading size="lg">Welcome to LingoLearn</Heading>
          <Text color="gray.500">Sign in to continue your study journey.</Text>
        </Stack>

        <Tabs variant="soft-rounded" colorScheme="blue" isFitted>
          <TabList>
            <Tab>Login</Tab>
            <Tab>Register</Tab>
          </TabList>
          <TabPanels>
            <TabPanel px={0}>
              <Stack as="form" spacing={4} onSubmit={handleLogin}>
                {loginError && (
                  <Alert status="error" borderRadius="md">
                    <AlertIcon />
                    {loginError}
                  </Alert>
                )}
                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel>Password</FormLabel>
                  <Input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </FormControl>
                <Button type="submit" colorScheme="blue" isLoading={submitting}>
                  Login
                </Button>
              </Stack>
            </TabPanel>
            <TabPanel px={0}>
              <Stack as="form" spacing={4} onSubmit={handleRegister}>
                {registerError && (
                  <Alert status="error" borderRadius="md">
                    <AlertIcon />
                    {registerError}
                  </Alert>
                )}
                <FormControl isRequired>
                  <FormLabel>Name</FormLabel>
                  <Input
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                  />
                </FormControl>
                <FormControl isRequired isInvalid={!isValidEmail(registerEmail) && !!registerEmail}>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                  />
                  <FormErrorMessage>Enter a valid email.</FormErrorMessage>
                </FormControl>
                <FormControl isRequired>
                  <FormLabel>Password</FormLabel>
                  <Input
                    type="password"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel>Confirm Password</FormLabel>
                  <Input
                    type="password"
                    value={registerConfirm}
                    onChange={(e) => setRegisterConfirm(e.target.value)}
                  />
                </FormControl>
                <Button type="submit" colorScheme="blue" isLoading={submitting}>
                  Create account
                </Button>
              </Stack>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Stack>
    </Box>
  )
}
