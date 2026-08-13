import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'zenme.auth.user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      role: user?.role || null,
      isAdmin: user?.role === 'admin',
      signIn: ({ email, name }) => {
        const derived = email.split('@')[0]
        const displayName =
          name || derived.charAt(0).toUpperCase() + derived.slice(1)
        setUser({ email, name: displayName, role: 'citizen' })
      },
      register: (data) =>
        setUser({
          email: data.email,
          name: data.anonymous ? 'Ciudadano anonimo' : data.name,
          role: 'citizen',
          anonymous: !!data.anonymous,
          phone: data.phone || null,
          state: data.state || null,
        }),
      signInAsAdmin: () =>
        setUser({ email: 'revisor@zenme.mx', name: 'Revisor demo', role: 'admin' }),
      signOut: () => setUser(null),
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
