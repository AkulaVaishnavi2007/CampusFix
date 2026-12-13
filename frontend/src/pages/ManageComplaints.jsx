import { useState } from 'react'
import * as admin from '../services/adminService'
import * as categories from '../services/categoryService'
import useData from '../components/useData'
import useListView from '../components/useListView'
import ComplaintCard, { label } from '../components/ComplaintCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
const STATUSES = ['PENDING', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'REJECTED']
export default function ManageComplaints() {
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const list = useData(() => admin.complaints(category), [category])
  const cats = useData(categories.list)
  const users = useData(admin.users)
  const view = useListView(list.data?.filter(c => !status || c.status === status))
  const run = async action => {
    try { await action(); await list.reload() } catch (e) { list.setError(e.message) }
  }
  const update = (e, id) => {
    e.preventDefault()
    const body = Object.fromEntries(new FormData(e.target))
    run(() => admin.setStatus(id, body))
  }
  if (!list.data) return list.error ? <ErrorMessage message={list.error} /> : <Loading />
  return <>
    <h1>Manage complaints</h1>
    <div className="row">
      <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{cats.data?.map(c => <option key={c.id} value={c.id}>{c.categoryName}</option>)}</select>
      <select aria-label="Status" value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{STATUSES.map(s => <option key={s} value={s}>{label(s)}</option>)}</select>
    </div>
    {view.controls}
    <ErrorMessage message={list.error || cats.error || users.error} />
    {!view.shown.length && <p>No complaints match.</p>}
    {view.shown.map(c => <ComplaintCard key={c.id} c={c}>
      {!['RESOLVED', 'REJECTED'].includes(c.status) && <>
        <select aria-label="Assign staff" value="" onChange={e => run(() => admin.assign(c.id, e.target.value))}>
          <option value="">Assign staff…</option>{users.data?.filter(u => u.role === 'STAFF').map(u => <option key={u.id} value={u.id}>{u.name}</option>)}</select>
        <form className="row" onSubmit={e => update(e, c.id)}>
          <select name="status" aria-label="New status">{(c.assignedStaff ? ['IN_PROGRESS', 'RESOLVED', 'REJECTED'] : ['REJECTED']).filter(s => s !== c.status).map(s => <option key={s} value={s}>{label(s)}</option>)}</select>
          <input name="remarks" placeholder="Remarks" maxLength={255} /><button>Update status</button></form>
      </>}
    </ComplaintCard>)}
    {view.pager}
  </>
}
