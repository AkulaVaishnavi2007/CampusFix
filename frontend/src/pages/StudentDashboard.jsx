import { Link, useLocation } from 'react-router-dom'
import * as complaints from '../services/complaintService'
import useData from '../components/useData'
import ComplaintCard from '../components/ComplaintCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
export default function StudentDashboard() {
  const { data, error } = useData(complaints.list)
  const { state } = useLocation()
  if (!data) return error ? <ErrorMessage message={error} /> : <Loading />
  const count = s => data.filter(c => c.status === s).length
  return <>
    {state?.welcome && <p className="success">Account created. You are logged in.</p>}
    <h1>Your dashboard</h1>
    <div className="stats"><div><b>{data.length}</b>Total</div>
      {['PENDING', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'].map(s => <div key={s}><b>{count(s)}</b>{s.replace('_', ' ').toLowerCase()}</div>)}</div>
    <h2>Recent complaints</h2>
    {!data.length && <p>No complaints yet. <Link to="/report">Report a problem</Link></p>}
    {[...data].sort((a, b) => b.id - a.id).slice(0, 3).map(c => <ComplaintCard key={c.id} c={c} />)}
  </>
}
