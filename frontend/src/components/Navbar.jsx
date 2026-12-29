import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
const links = {
  STUDENT: [['/dashboard', '🏠', 'Home'], ['/report', '📝', 'Report a problem'], ['/complaints', '📋', 'My complaints']],
  ADMIN: [['/admin', '📊', 'Overview'], ['/manage', '🛠️', 'Complaints']],
  STAFF: [['/assigned', '🧰', 'My tasks']]
}
export default function Navbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  if (!user) return <header className="topbar"><strong className="brand">CampusFix</strong></header>
  return <header className={`sidebar ${open ? 'open' : ''}`}>
    <div className="sb-head">
      <strong className="brand">CampusFix</strong>
      <button className="menu ghost" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
    </div>
    <nav onClick={() => setOpen(false)}>
      {links[user.role].map(([to, icon, text]) => <NavLink key={to} to={to}><span aria-hidden="true">{icon}</span>{text}</NavLink>)}
    </nav>
    <div className="sb-foot">
      <div className="who"><b>{user.name}</b><small>{user.role.toLowerCase()}</small></div>
      <button className="ghost" onClick={logout}>Log out</button>
    </div>
  </header>
}
