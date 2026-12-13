import * as admin from '../services/adminService'
import * as categories from '../services/categoryService'
import useData from '../components/useData'
import ErrorMessage from '../components/ErrorMessage'
export default function AdminDashboard() {
  const stats = useData(admin.stats)
  const cats = useData(categories.list)
  const users = useData(admin.users)
  const run = async (source, action) => {
    try { await action(); await source.reload() } catch (e) { source.setError(e.message) }
  }
  const submit = (source, action) => e => {
    e.preventDefault()
    const form = e.target
    run(source, async () => { await action(Object.fromEntries(new FormData(form))); form.reset() })
  }
  const rename = c => {
    const categoryName = window.prompt('New category name', c.categoryName)?.trim()
    if (categoryName) run(cats, () => categories.update(c.id, { categoryName, description: c.description }))
  }
  return <>
    <h1>Admin dashboard</h1><ErrorMessage message={stats.error} />
    <div className="stats">{stats.data && Object.entries(stats.data).map(([k, v]) => <div key={k}><b>{v}</b>{k.replace('_', ' ').toLowerCase()}</div>)}</div>
    <h2>Categories</h2><ErrorMessage message={cats.error} />
    <ul>{cats.data?.map(c => <li key={c.id}>{c.categoryName} <button onClick={() => rename(c)}>Rename</button> <button onClick={() => run(cats, () => categories.remove(c.id))}>Delete</button></li>)}</ul>
    <form onSubmit={submit(cats, categories.create)}>
      <label>Category name<input name="categoryName" required /></label>
      <label>Description<input name="description" /></label><button>Add category</button></form>
    <h2>Users</h2><ErrorMessage message={users.error} />
    <ul>{users.data?.map(u => <li key={u.id}>{u.name}, {u.email} ({u.role.toLowerCase()})</li>)}</ul>
    <form onSubmit={submit(users, admin.addStaff)}>
      <label>Staff name<input name="name" required /></label>
      <label>Staff email<input name="email" type="email" required /></label>
      <label>Temporary password<input name="password" type="password" required minLength={8} /></label><button>Add staff</button></form>
  </>
}
