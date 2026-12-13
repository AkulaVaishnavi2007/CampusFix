import api from './api'
export const list = () => api.get('/categories')
export const create = body => api.post('/categories', body)
export const update = (id, body) => api.put(`/categories/${id}`, body)
export const remove = id => api.delete(`/categories/${id}`)
