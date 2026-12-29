import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import ReportComplaint from './pages/ReportComplaint'
import MyComplaints from './pages/MyComplaints'
import AdminDashboard from './pages/AdminDashboard'
import ManageComplaints from './pages/ManageComplaints'
function SlowNotice() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const on = () => setSlow(true), off = () => setSlow(false)
    window.addEventListener('server-slow', on); window.addEventListener('server-ok', off)
    return () => { window.removeEventListener('server-slow', on); window.removeEventListener('server-ok', off) }
  }, [])
  return slow ? <div className="notice" role="status">The server is waking up after a quiet period. This can take up to a minute. Please wait.</div> : null
}
export default function App() {
  const { user } = useAuth()
  return <div className={`layout ${user ? '' : 'out'}`}><Navbar /><div className="content"><SlowNotice /><main><Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route element={<ProtectedRoute role="STUDENT" />}>
      <Route path="/dashboard" element={<StudentDashboard />} />
      <Route path="/report" element={<ReportComplaint />} />
      <Route path="/complaints" element={<MyComplaints />} />
    </Route>
    <Route element={<ProtectedRoute role="ADMIN" />}>
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/manage" element={<ManageComplaints />} />
    </Route>
    <Route element={<ProtectedRoute role="STAFF" />}>
      <Route path="/assigned" element={<MyComplaints title="My tasks" editable={false} />} />
    </Route>
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes></main></div></div>
}
