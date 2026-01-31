import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type AuthUser = {
  id: string
  name: string
  email: string
}

type StoredUser = AuthUser & {
  passwordHash: string
  createdAt: string
}

type Session = {
  userId: string
  token: string
  createdAt: string
}

type AuthResult = {
  ok: boolean
  message?: string
}

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  register: (payload: { name: string; email: string; password: string }) => Promise<AuthResult>
  login: (payload: { email: string; password: string }) => Promise<AuthResult>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const USERS_KEY = 'll-users'
const SESSION_KEY = 'll-session'

const readUsers = (): StoredUser[] => {
  const raw = localStorage.getItem(USERS_KEY)
  if (!raw) return []
  try {
    const data = JSON.parse(raw) as StoredUser[]
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

const writeUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const readSession = (): Session | null => {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Session
  } catch {
    return null
  }
}

const writeSession = (session: Session | null) => {
  if (!session) {
    localStorage.removeItem(SESSION_KEY)
    return
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

const safeUUID = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `user_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

const hashPassword = async (password: string) => {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    return btoa(password)
  }
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const toAuthUser = (user: StoredUser): AuthUser => ({
  id: user.id,
  name: user.name,
  email: user.email
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = readSession()
    if (!session) {
      setLoading(false)
      return
    }
    const users = readUsers()
    const match = users.find((u) => u.id === session.userId)
    setUser(match ? toAuthUser(match) : null)
    setLoading(false)
  }, [])

  const register = async (payload: {
    name: string
    email: string
    password: string
  }): Promise<AuthResult> => {
    const email = payload.email.trim().toLowerCase()
    const name = payload.name.trim()
    if (!email || !name || !payload.password) {
      return { ok: false, message: 'Please fill in all fields' }
    }

    const users = readUsers()
    if (users.some((u) => u.email === email)) {
      return { ok: false, message: 'Email already registered' }
    }

    const passwordHash = await hashPassword(payload.password)
    const newUser: StoredUser = {
      id: safeUUID(),
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString()
    }

    const next = [...users, newUser]
    writeUsers(next)

    const session: Session = {
      userId: newUser.id,
      token: safeUUID(),
      createdAt: new Date().toISOString()
    }
    writeSession(session)
    setUser(toAuthUser(newUser))
    return { ok: true }
  }

  const login = async (payload: {
    email: string
    password: string
  }): Promise<AuthResult> => {
    const email = payload.email.trim().toLowerCase()
    if (!email || !payload.password) {
      return { ok: false, message: 'Please fill in all fields' }
    }

    const users = readUsers()
    const match = users.find((u) => u.email === email)
    if (!match) {
      return { ok: false, message: 'Invalid email or password' }
    }

    const passwordHash = await hashPassword(payload.password)
    if (passwordHash !== match.passwordHash) {
      return { ok: false, message: 'Invalid email or password' }
    }

    const session: Session = {
      userId: match.id,
      token: safeUUID(),
      createdAt: new Date().toISOString()
    }
    writeSession(session)
    setUser(toAuthUser(match))
    return { ok: true }
  }

  const logout = () => {
    writeSession(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      register,
      login,
      logout
    }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
