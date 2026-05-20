import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fixora_admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('fixora_admin_token')
      localStorage.removeItem('fixora_admin_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
}

export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),
  getWorkers: (params) => api.get('/admin/workers', { params }),
  approveWorker: (id, data) => api.put(`/admin/workers/${id}/approve`, data),
  blockUser: (data) => api.put('/admin/users/block', data),
  getBookings: (params) => api.get('/admin/bookings', { params }),
  getPayments: (params) => api.get('/admin/payments', { params }),
  getAnalytics: (params) => api.get('/admin/analytics', { params }),
  updateSettings: (data) => api.put('/admin/settings', data),
}

export const reviewApi = {
  getAll: (params) => api.get('/reviews/all', { params }),
  toggleVisibility: (id) => api.put(`/reviews/${id}/visibility`),
}

export const userApi = {
  getAll: (params) => api.get('/users', { params }),
  updateStatus: (id, data) => api.put(`/users/${id}/status`, data),
}

export const serviceApi = {
  getAll: () => api.get('/services'),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
  seed: () => api.post('/services/seed'),
}

export const notificationApi = {
  sendAnnouncement: (data) => api.post('/notifications/announce', data),
}

export default api
