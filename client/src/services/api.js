import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  adminLogin: (data) => api.post('/auth/admin/login', data),
  getMe: () => api.get('/auth/me'),
};

export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  uploadProfilePicture: (formData) =>
    api.post('/user/upload-profile-picture', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export const registrationAPI = {
  registerEvent: (data) => api.post('/registration/register-event', data),
  generateQR: () => api.post('/registration/generate-qrcode'),
  generateReceipt: () => api.get('/registration/generate-receipt', { responseType: 'text' }),
};

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getParticipants: () => api.get('/admin/participants'),
  getParticipant: (id) => api.get(`/admin/participants/${id}`),
  updateParticipant: (id, data) => api.put(`/admin/participants/${id}`, data),
  deleteParticipant: (id) => api.delete(`/admin/participants/${id}`),
  exportParticipants: () => api.get('/admin/export-participants', { responseType: 'blob' }),
};

export default api;
