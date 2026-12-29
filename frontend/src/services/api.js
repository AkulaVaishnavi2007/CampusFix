import axios from 'axios'
const base = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
export const fileUrl = p => (p && p.startsWith('/') ? base.replace(/\/api\/?$/, '') + p : p)
const api = axios.create({ baseURL: base, timeout: 180000 })

// Tell the page when the server is slow to answer (a free host wakes up after being idle).
let pending = 0, timer
const start = () => { if (pending++ === 0) timer = setTimeout(() => window.dispatchEvent(new Event('server-slow')), 6000) }
const stop = () => { if (--pending <= 0) { pending = 0; clearTimeout(timer); window.dispatchEvent(new Event('server-ok')) } }

// Wake the backend as soon as the website opens, so it is ready by the time someone logs in.
start()
fetch(`${base}/categories`, { mode: 'no-cors' }).catch(() => {}).finally(stop)

api.interceptors.request.use(c => {
  const token = sessionStorage.getItem('token')
  if (token) c.headers.Authorization = `Bearer ${token}`
  start()
  return c
})
api.interceptors.response.use(r => { stop(); return r.data }, async e => {
  stop()
  const cfg = e.config
  const safe = cfg && (cfg.method === 'get' || cfg.url === '/auth/login')
  // No answer at all usually means the free server is still waking up: wait and try again.
  if (!e.response && safe && (cfg._tries || 0) < 3) {
    cfg._tries = (cfg._tries || 0) + 1
    window.dispatchEvent(new Event('server-slow'))
    await new Promise(r => setTimeout(r, 15000))
    return api(cfg)
  }
  const status = e.response?.status
  if (status === 401 && !cfg.url.startsWith('/auth/')) window.dispatchEvent(new Event('session-expired'))
  const message = !e.response ? 'Cannot reach the server. If it was idle, wait a minute and try again.'
    : e.response.data?.detail || (status >= 500 ? 'Server error. Please try again in a moment.'
    : status === 401 ? 'Your session expired. Please log in again.' : 'Request failed.')
  return Promise.reject(new Error(message))
})
export default api
