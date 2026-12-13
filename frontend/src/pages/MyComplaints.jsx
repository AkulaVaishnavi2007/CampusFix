import { useNavigate } from 'react-router-dom'
import * as complaints from '../services/complaintService'
import useData from '../components/useData'
import useListView from '../components/useListView'
import ComplaintCard from '../components/ComplaintCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
export default function MyComplaints({ title = 'My complaints', editable = true }) {
  const { data, error, reload, setError } = useData(complaints.list)
  const view = useListView(data)
  const navigate = useNavigate()
  const remove = async id => {
    if (!window.confirm(`Delete complaint #${id}?`)) return
    try { await complaints.remove(id); await reload() } catch (e) { setError(e.message) }
  }
  if (!data) return error ? <ErrorMessage message={error} /> : <Loading />
  return <>
    <h1>{title}</h1>
    <div className="row"><button onClick={reload}>Refresh</button></div>
    {view.controls}
    <ErrorMessage message={error} />
    {!view.shown.length && <p>No complaints to show.</p>}
    {view.shown.map(c => <ComplaintCard key={c.id} c={c}>
      {editable && c.status === 'PENDING' && <div className="row">
        <button onClick={() => navigate('/report', { state: { complaint: c } })}>Edit</button>
        <button onClick={() => remove(c.id)}>Delete</button></div>}
    </ComplaintCard>)}
    {view.pager}
  </>
}
