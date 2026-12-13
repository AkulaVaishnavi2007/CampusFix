import { useState } from 'react'
import * as complaints from '../services/complaintService'
import ErrorMessage from './ErrorMessage'
import { fileUrl } from '../services/api'
export const label = s => s.replace('_', ' ').toLowerCase()
export default function ComplaintCard({ c, children }) {
  const [log, setLog] = useState(null)
  const [error, setError] = useState('')
  const load = e => {
    if (e.currentTarget.open) complaints.history(c.id).then(setLog).catch(x => setError(x.message))
  }
  return <article className={`card ${c.status}`}>
    <h3>#{c.id} {c.title}</h3>
    <p>{c.category}, {c.location}. Submitted {new Date(c.createdAt).toLocaleDateString()} by {c.reportedBy}.</p>
    <p><span className={`badge ${c.status}`}>{label(c.status)}</span>{c.assignedStaff && ` Assigned to ${c.assignedStaff}`}</p>
    <details key={c.updatedAt} onToggle={load}><summary>View details</summary>
      <p>{c.description}</p>
      {(c.imageUrl || '').startsWith('/api/files/') || (c.imageUrl || '').startsWith('http') ? <a href={fileUrl(c.imageUrl)} target="_blank" rel="noreferrer"><img className="photo" loading="lazy" alt="Complaint" src={fileUrl(c.imageUrl)} /></a> : null}
      <ErrorMessage message={error} />
      <ul>{log?.map((h, i) => <li key={i}>{label(h.newStatus)}, {new Date(h.updatedAt).toLocaleString()}{h.remarks && `: ${h.remarks}`}</li>)}</ul>
    </details>
    {children}
  </article>
}
