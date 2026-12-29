import axios from 'axios'
const base = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
export const fileUrl = p => (p && p.startsWith('/') ? base.replace(/\/api\/?$/, '') + p : p)
const api = axios.create({ baseURL: base, timeout: 180000 })

// Tell the page when the server is slow to answer (a free host wakes up after being idle).
let pending = 0, timer
const start = () => { if (pending++ === 0) timer = setTimeout(() => window.dispatchEvent(new Event('server-slow')), 6000) }
const stop = () => { if (--pending <= 0) { pending = 0; clearTimeout(timer); window.dispatchEvent(new Event('server-ok')) } }

api.interceptors.request.use(c => {
  const token = sessionStorage.getItem('token')
  if (token) c.headers.Authorization = `Bearer ${token}`
  start()
  return c
})
api.interceptors.response.use(r => { stop(); return r.data }, e => {
  stop()
  const status = e.response?.status
  if (status === 401 && !e.config.url.startsWith('/auth/')) window.dispatchEvent(new Event('session-expired'))
  const message = !e.response ? 'Cannot reach the server. If it was idle, wait a minute and try again.'
    : e.response.data?.detail || (status >= 500 ? 'Server error. Please try again in a moment.'
    : status === 401 ? 'Your session expired. Please log in again.' : 'Request failed.')
  return Promise.reject(new Error(message))
})
export default api
