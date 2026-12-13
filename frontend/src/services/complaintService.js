import api from './api'
export const list = () => api.get('/complaints')
export const create = body => api.post('/complaints', body)
export const update = (id, body) => api.put(`/complaints/${id}`, body)
export const remove = id => api.delete(`/complaints/${id}`)
export const history = id => api.get(`/complaints/${id}/history`)
export const upload = file => { const f = new FormData(); f.append('file', file); return api.post('/files', f) }
