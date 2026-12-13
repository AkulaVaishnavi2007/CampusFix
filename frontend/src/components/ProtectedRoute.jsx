import { Navigate, Outlet } from 'react-router-dom'
import { useAuth, home } from '../context/AuthContext'
import Loading from './Loading'
export default function ProtectedRoute({ role }) {
  const { user, loading } = useAuth()
  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace />
  return user.role === role ? <Outlet /> : <Navigate to={home(user.role)} replace />
}
