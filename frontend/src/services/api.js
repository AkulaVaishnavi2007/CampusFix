import axios from 'axios'
const base = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
export const fileUrl = p => (p && p.startsWith('/') ? base.replace(/\/api\/?$/, '') + p : p)
const api = axios.create({ baseURL: base, timeout: 70000 })
api.interceptors.request.use(c => {
  const token = sessionStorage.getItem('token')
  if (token) c.headers.Authorization = `Bearer ${token}`
  return c
})
api.interceptors.response.use(r => r.data, e => {
  const status = e.response?.status
  if (status === 401 && !e.config.url.startsWith('/auth/')) window.dispatchEvent(new Event('session-expired'))
  const message = !e.response ? 'Cannot reach the server. Check that the backend is running.'
    : e.response.data?.detail || (status >= 500 ? 'Server error. Check the backend log and MySQL.'
    : status === 401 ? 'Your session expired. Log in again.' : 'Request failed.')
  return Promise.reject(new Error(message))
})
export default api
