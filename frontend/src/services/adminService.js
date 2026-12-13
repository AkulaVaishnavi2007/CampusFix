import api from './api'
export const stats = () => api.get('/admin/dashboard')
export const complaints = categoryId => api.get('/admin/complaints', { params: categoryId ? { categoryId } : {} })
export const users = () => api.get('/users')
export const addStaff = body => api.post('/admin/staff', body)
export const assign = (id, staffId) => api.patch(`/admin/complaints/${id}/assign/${staffId}`)
export const setStatus = (id, body) => api.patch(`/admin/complaints/${id}/status`, body)
