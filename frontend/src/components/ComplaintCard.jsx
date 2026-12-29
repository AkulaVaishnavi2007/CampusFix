import { useState } from 'react'
import * as complaints from '../services/complaintService'
import ErrorMessage from './ErrorMessage'
import { fileUrl } from '../services/api'
export const label = s => s.replace('_', ' ').toLowerCase()
const STEPS = [['PENDING', 'Received'], ['ASSIGNED', 'Assigned'], ['IN_PROGRESS', 'Being fixed'], ['RESOLVED', 'Fixed']]
export default function ComplaintCard({ c, children }) {
  const [log, setLog] = useState(null)
  const [error, setError] = useState('')
  const load = e => {
    if (e.currentTarget.open) complaints.history(c.id).then(setLog).catch(x => setError(x.message))
  }
  const at = STEPS.findIndex(([s]) => s === c.status)
  const hasImage = (c.imageUrl || '').startsWith('/api/files/') || (c.imageUrl || '').startsWith('http')
  return <article className={`card ${c.status}`}>
    <div className="top"><h3>#{c.id} {c.title}</h3><span className={`badge ${c.status}`}>{label(c.status)}</span></div>
    <p className="muted">{c.category} · {c.location} · {new Date(c.createdAt).toLocaleDateString()} · by {c.reportedBy}</p>
    {c.status === 'REJECTED'
      ? <p className="rejected">This complaint was rejected. Open the details to see why.</p>
      : <ol className="tracker" aria-label="Progress">{STEPS.map(([s, text], i) => <li key={s} className={i <= at ? 'done' : ''}>{text}</li>)}</ol>}
    {c.assignedStaff && <p className="muted">Assigned to {c.assignedStaff}</p>}
    <details key={c.updatedAt} onToggle={load}><summary>View details</summary>
      <p>{c.description}</p>
      {hasImage && <a href={fileUrl(c.imageUrl)} target="_blank" rel="noreferrer"><img className="photo" loading="lazy" alt="Complaint" src={fileUrl(c.imageUrl)} /></a>}
      <ErrorMessage message={error} />
      <ul className="history">{log?.map((h, i) => <li key={i}><b>{label(h.newStatus)}</b>, {new Date(h.updatedAt).toLocaleString()}{h.remarks && `: ${h.remarks}`}</li>)}</ul>
    </details>
    {children}
  </article>
}
