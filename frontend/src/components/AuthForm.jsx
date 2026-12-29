import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth, home } from '../context/AuthContext'
import * as auth from '../services/authService'
import ErrorMessage from './ErrorMessage'
export default function AuthForm({ isRegister }) {
  const { user, signIn } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [show, setShow] = useState(false)
  if (user) return <Navigate to={home(user.role)} replace state={{ welcome: isRegister }} />
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError('')
    try { await signIn(isRegister ? auth.register : auth.login, Object.fromEntries(new FormData(e.target))) }
    catch (x) { setError(x.message) }
    setBusy(false)
  }
  return <div className="auth"><form onSubmit={submit} className="panel">
    <h1>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
    <p className="muted">{isRegister ? 'Students can report campus problems and follow their progress.' : 'Log in to report a problem or check its progress.'}</p>
    {isRegister && <label>Your name<input name="name" required autoComplete="name" /></label>}
    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
    <label>Password
      <span className="pw">
        <input name="password" type={show ? 'text' : 'password'} required minLength={isRegister ? 8 : undefined} maxLength={64} autoComplete={isRegister ? 'new-password' : 'current-password'} />
        <button type="button" className="ghost" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
      </span>
      {isRegister && <small className="muted">At least 8 characters.</small>}
    </label>
    <ErrorMessage message={error} />
    <button className="btn" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
    <p className="center"><Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'I already have an account' : 'New here? Create a student account'}</Link></p>
  </form></div>
}
