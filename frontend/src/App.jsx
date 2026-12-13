import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import ReportComplaint from './pages/ReportComplaint'
import MyComplaints from './pages/MyComplaints'
import AdminDashboard from './pages/AdminDashboard'
import ManageComplaints from './pages/ManageComplaints'
export default function App() {
  return <><Navbar /><main><Routes>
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
      <Route path="/assigned" element={<MyComplaints title="Assigned to me" editable={false} />} />
    </Route>
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes></main></>
}
