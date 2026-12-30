import axiosClient from './axiosClient';

export const eventApi = {
  getEvents: (params) => axiosClient.get('/api/events', { params }),
  getEventById: (id) => axiosClient.get(`/api/events/${id}`),
  getCategories: (includeInactive = false) => axiosClient.get('/api/categories', { params: { activeOnly: !includeInactive } }),
  getPublicOrganizer: (id) => axiosClient.get(`/api/organizers/${id}`),
  getMyEvents: () => axiosClient.get('/api/events/organizer/me'),
  createEvent: (payload) => axiosClient.post('/api/events', payload),
  updateEvent: (id, payload) => axiosClient.put(`/api/events/${id}`, payload),
  updateEventStatus: (id, status) => axiosClient.patch(`/api/events/${id}/status`, { status }),
  deleteEvent: (id) => axiosClient.delete(`/api/events/${id}`),
  createCategory: (payload) => axiosClient.post('/api/categories', payload),
  updateCategory: (id, payload) => axiosClient.put(`/api/categories/${id}`, payload),
  deleteCategory: (id) => axiosClient.delete(`/api/categories/${id}`),
};
