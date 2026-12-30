import axiosClient from './axiosClient';

export const organizerApi = {
  createProfile: (payload) => axiosClient.post('/api/organizers/profile', payload),
  getMyProfile: () => axiosClient.get('/api/organizers/profile/me'),
  updateMyProfile: (payload) => axiosClient.put('/api/organizers/profile/me', payload),
  listOrganizers: (status) => axiosClient.get('/api/organizers', { params: status ? { status } : {} }),
  verifyOrganizer: (id, verified) => axiosClient.patch(`/api/organizers/${id}/verify`, null, { params: { verified } }),
  getOrganizerById: (id) => axiosClient.get(`/api/organizers/${id}`),
};
