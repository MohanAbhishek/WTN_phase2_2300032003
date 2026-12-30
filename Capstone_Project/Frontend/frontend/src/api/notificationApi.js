import axiosClient from './axiosClient';

export const notificationApi = {
  getMyNotifications: (unreadOnly = false) => axiosClient.get('/api/notifications/my', { params: { unreadOnly } }),
  getUnreadCount: () => axiosClient.get('/api/notifications/my/unread-count'),
  markAsRead: (id) => axiosClient.patch(`/api/notifications/${id}/read`),
  markAllAsRead: () => axiosClient.patch('/api/notifications/my/read-all'),
};
