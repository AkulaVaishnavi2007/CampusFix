import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth, home } from '../context/AuthContext'
import * as auth from '../services/authService'
import ErrorMessage from './ErrorMessage'
export default function AuthForm({ isRegister }) {
  const { user, signIn } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to={home(user.role)} replace state={{ welcome: isRegister }} />
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError('')
    try { await signIn(isRegister ? auth.register : auth.login, Object.fromEntries(new FormData(e.target))) }
    catch (x) { setError(x.message) }
    setBusy(false)
  }
  return <form onSubmit={submit}>
    <h1>{isRegister ? 'Create your student account' : 'Log in'}</h1>
    {isRegister && <label>Name<input name="name" required /></label>}
    <label>Email<input name="email" type="email" required /></label>
    <label>Password<input name="password" type="password" required minLength={isRegister ? 8 : undefined} maxLength={64} /></label>
    <ErrorMessage message={error} />
    <button disabled={busy}>{isRegister ? 'Register' : 'Log in'}</button>
    <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'I already have an account' : 'Create a student account'}</Link>
  </form>
}
