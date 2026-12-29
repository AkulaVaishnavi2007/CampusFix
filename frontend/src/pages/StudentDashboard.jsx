import { Link, useLocation } from 'react-router-dom'
import * as complaints from '../services/complaintService'
import { useAuth } from '../context/AuthContext'
import useData from '../components/useData'
import ComplaintCard from '../components/ComplaintCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
export default function StudentDashboard() {
  const { user } = useAuth()
  const { data, error } = useData(complaints.list)
  const { state } = useLocation()
  if (!data) return error ? <ErrorMessage message={error} /> : <Loading />
  const n = (...s) => data.filter(c => s.includes(c.status)).length
  const stats = [['Total', data.length, ''], ['Waiting', n('PENDING', 'ASSIGNED'), 'PENDING'], ['Being fixed', n('IN_PROGRESS'), 'IN_PROGRESS'], ['Fixed', n('RESOLVED'), 'RESOLVED'], ['Rejected', n('REJECTED'), 'REJECTED']]
  return <>
    {state?.welcome && <p className="success">Your account is ready. Welcome!</p>}
    <section className="hero">
      <h1>Hello, {user.name.split(' ')[0]}</h1>
      <p>Spot a problem on campus? Tell us and follow its progress here.</p>
      <Link className="btn" to="/report">+ Report a problem</Link>
    </section>
    <div className="stats">{stats.map(([t, v, k]) => <div key={t} className={`stat ${k}`}><b>{v}</b>{t}</div>)}</div>
    <h2>Recent complaints</h2>
    {!data.length && <p className="empty">You haven't reported anything yet. <Link to="/report">Report your first problem</Link></p>}
    {[...data].sort((a, b) => b.id - a.id).slice(0, 3).map(c => <ComplaintCard key={c.id} c={c} />)}
    {data.length > 3 && <p><Link to="/complaints">See all my complaints</Link></p>}
  </>
}
