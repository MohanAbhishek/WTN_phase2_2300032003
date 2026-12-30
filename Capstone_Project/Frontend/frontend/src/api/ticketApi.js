import axiosClient from './axiosClient';

export const ticketApi = {
  bookEvent: (payload) => axiosClient.post('/api/tickets/book', payload),
  payBooking: (bookingId, payload) => axiosClient.post(`/api/tickets/bookings/${bookingId}/pay`, payload),
  cancelBooking: (bookingId) => axiosClient.post(`/api/tickets/bookings/${bookingId}/cancel`),
  getMyBookings: () => axiosClient.get('/api/tickets/my'),
  getTicketByCode: (ticketCode) => axiosClient.get(`/api/tickets/${ticketCode}`),
  getTicketQrBlob: (ticketCode) => axiosClient.get(`/api/tickets/${ticketCode}/qr`, { responseType: 'blob' }),
  getEventBookings: (eventId) => axiosClient.get(`/api/tickets/event/${eventId}`),
};
