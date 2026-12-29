import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import * as complaints from '../services/complaintService'
import * as categories from '../services/categoryService'
import { fileUrl } from '../services/api'
import useData from '../components/useData'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
export default function ReportComplaint() {
  const editing = useLocation().state?.complaint
  const navigate = useNavigate()
  const { data, error, setError } = useData(categories.list)
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  if (!data) return error ? <ErrorMessage message={error} /> : <Loading />
  const submit = async e => {
    e.preventDefault()
    const form = e.target
    const fd = new FormData(form)
    const file = fd.get('image')
    fd.delete('image')
    const body = Object.fromEntries([...fd].map(([k, v]) => [k, v.trim()]))
    if (!body.title || !body.description || !body.location) return setError('Fill in title, description and location.')
    if (!file?.size && !editing?.imageUrl) return setError('Please attach a photo of the problem.')
    if (file?.size > 5 * 1024 * 1024) return setError('The image must be 5 MB or smaller.')
    body.categoryId = Number(body.categoryId)
    setBusy(true); setError(''); setDone(false)
    try {
      body.imageUrl = file?.size ? (await complaints.upload(file)).url : editing?.imageUrl
      if (editing) { await complaints.update(editing.id, body); navigate('/complaints') }
      else { await complaints.create(body); form.reset(); setDone(true) }
    } catch (x) { setError(x.message) }
    setBusy(false)
  }
  return <form onSubmit={submit} key={editing?.id || 'new'}>
    <h1>{editing ? `Edit complaint #${editing.id}` : 'Report a problem'}</h1>
    {!data.length && <p>No categories yet. Ask an admin to add one.</p>}
    <label>Title<input name="title" required maxLength={255} defaultValue={editing?.title} /></label>
    <label>Description<textarea name="description" required maxLength={2000} rows={5} defaultValue={editing?.description} /></label>
    <label>Category<select name="categoryId" required defaultValue={data.find(c => c.categoryName === editing?.category)?.id || ''}>
      <option value="">Choose a category</option>{data.map(c => <option key={c.id} value={c.id}>{c.categoryName}</option>)}</select></label>
    <label>Campus location<input name="location" required maxLength={255} defaultValue={editing?.location} /></label>
    <label>Photo (required, JPG, PNG, WEBP or GIF, up to 5 MB)
      <input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!editing?.imageUrl} /></label>
    {editing?.imageUrl && <p>Current photo is kept unless you choose a new one. <img className="photo" alt="Current" src={fileUrl(editing.imageUrl)} /></p>}
    <ErrorMessage message={error} />
    {done && <p className="success">Complaint submitted. <Link to="/complaints">View my complaints</Link></p>}
    <button disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Submit complaint'}</button>
  </form>
}