import { useState } from 'react'
const SORTS = {
  newest: (a, b) => b.id - a.id, oldest: (a, b) => a.id - b.id,
  title: (a, b) => a.title.localeCompare(b.title), status: (a, b) => a.status.localeCompare(b.status)
}
export default function useListView(items, pageSize = 5) {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(0)
  const t = q.trim().toLowerCase()
  const filtered = (items || [])
    .filter(c => !t || [c.id, c.title, c.description, c.location, c.category, c.reportedBy].join(' ').toLowerCase().includes(t))
    .sort(SORTS[sort])
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(page, pages - 1)
  const controls = <div className="row">
    <input type="search" aria-label="Search" placeholder="Search complaints" value={q} onChange={e => { setQ(e.target.value); setPage(0) }} />
    <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
      <option value="newest">Newest first</option><option value="oldest">Oldest first</option>
      <option value="title">Title A to Z</option><option value="status">Status</option></select>
  </div>
  const pager = pages > 1 && <div className="row">
    <button disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</button>
    <span>Page {current + 1} of {pages} ({filtered.length} complaints)</span>
    <button disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</button>
  </div>
  return { shown: filtered.slice(current * pageSize, (current + 1) * pageSize), controls, pager }
}
