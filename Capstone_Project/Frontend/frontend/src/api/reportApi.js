import axiosClient from './axiosClient';

export const reportApi = {
  getOrganizerReport: () => axiosClient.get('/api/reports/bookings/organizer/me'),
  getEventReport: (eventId) => axiosClient.get(`/api/reports/bookings/event/${eventId}`),
};
