import axiosClient from './axiosClient';

export const authApi = {
  register: (payload) => axiosClient.post('/api/auth/register', payload),
  login: (payload) => axiosClient.post('/api/auth/login', payload),
  getMe: () => axiosClient.get('/api/auth/me'),
  getUserById: (id) => axiosClient.get(`/api/auth/users/${id}`),
  getAdminUsers: (role) => axiosClient.get('/api/auth/admin/users', { params: role ? { role } : {} }),
  updateUserStatus: (id) => axiosClient.patch(`/api/auth/admin/users/${id}/status`),
};
