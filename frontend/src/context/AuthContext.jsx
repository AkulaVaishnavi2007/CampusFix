import { createContext, useContext, useEffect, useState } from 'react'
import * as auth from '../services/authService'
const Ctx = createContext()
export const useAuth = () => useContext(Ctx)
export const home = role => ({ ADMIN: '/admin', STAFF: '/assigned', STUDENT: '/dashboard' })[role]
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(!!sessionStorage.getItem('token'))
  const logout = () => { sessionStorage.removeItem('token'); setUser(null) }
  useEffect(() => {
    window.addEventListener('session-expired', logout)
    if (sessionStorage.getItem('token')) auth.me().then(setUser).catch(logout).finally(() => setLoading(false))
    return () => window.removeEventListener('session-expired', logout)
  }, [])
  const signIn = async (action, body) => {
    const res = await action(body)
    sessionStorage.setItem('token', res.token)
    setUser(await auth.me())
  }
  return <Ctx.Provider value={{ user, loading, signIn, logout }}>{children}</Ctx.Provider>
}
