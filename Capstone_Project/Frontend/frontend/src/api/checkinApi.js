import axiosClient from './axiosClient';

export const checkinApi = {
  scanCheckIn: (payload) => axiosClient.post('/api/checkins/scan', payload),
  verifyTicket: (ticketCode) => axiosClient.get(`/api/checkins/verify/${ticketCode}`),
  getEventCheckIns: (eventId, status) => axiosClient.get(`/api/checkins/event/${eventId}`, { params: status ? { status } : {} }),
  getEventAttendance: (eventId) => axiosClient.get(`/api/checkins/event/${eventId}/attendance`),
};
