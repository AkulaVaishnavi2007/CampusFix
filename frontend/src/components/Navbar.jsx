import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
const links = {
  STUDENT: [['/dashboard', 'Dashboard'], ['/report', 'Report a problem'], ['/complaints', 'My complaints']],
  ADMIN: [['/admin', 'Dashboard'], ['/manage', 'Manage complaints']],
  STAFF: [['/assigned', 'Assigned to me']]
}
export default function Navbar() {
  const { user, logout } = useAuth()
  return <nav><strong>CampusFix</strong>
    {user && <>{links[user.role].map(([to, text]) => <NavLink key={to} to={to}>{text}</NavLink>)}
      <button onClick={logout}>Log out {user.name}</button></>}
  </nav>
}
