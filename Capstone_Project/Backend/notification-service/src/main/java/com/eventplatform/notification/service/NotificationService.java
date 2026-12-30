package com.eventplatform.notification.service;

import com.eventplatform.notification.dto.NotificationResponse;
import com.eventplatform.notification.dto.SendNotificationRequest;
import com.eventplatform.notification.exception.ForbiddenException;
import com.eventplatform.notification.exception.NotificationNotFoundException;
import com.eventplatform.notification.model.Notification;
import com.eventplatform.notification.model.NotificationStatus;
import com.eventplatform.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationRepository notificationRepository;

    @Transactional
    public NotificationResponse sendNotification(SendNotificationRequest request) {
        Notification notification = Notification.builder()
                .userId(request.getUserId())
                .recipientEmail(request.getRecipientEmail())
                .recipientName(request.getRecipientName())
                .eventId(request.getEventId())
                .referenceCode(request.getReferenceCode())
                .type(request.getType())
                .channel(request.getChannel() != null ? request.getChannel() : com.eventplatform.notification.model.NotificationChannel.EMAIL)
                .subject(request.getSubject())
                .message(request.getMessage())
                .status(NotificationStatus.SENT)
                .readFlag(false)
                .build();

        Notification saved = notificationRepository.save(notification);

        // Structured email simulation log as requested
        log.info("========================================");
        log.info("[EMAIL SIMULATION DISPATCH]");
        log.info("TO: {} <{}>", saved.getRecipientName() != null ? saved.getRecipientName() : "User", saved.getRecipientEmail());
        log.info("SUBJECT: {}", saved.getSubject());
        log.info("TYPE: {}", saved.getType());
        log.info("REFERENCE: {}", saved.getReferenceCode() != null ? saved.getReferenceCode() : "N/A");
        log.info("BODY:\n{}", saved.getMessage());
        log.info("========================================");

        return NotificationResponse.fromEntity(saved);
    }

    public List<NotificationResponse> getUserNotifications(Long userId, boolean unreadOnly) {
        List<Notification> notifications;
        if (unreadOnly) {
            notifications = notificationRepository.findByUserIdAndReadFlagFalseOrderBySentAtDesc(userId);
        } else {
            notifications = notificationRepository.findByUserIdOrderBySentAtDesc(userId);
        }
        return notifications.stream()
                .map(NotificationResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public long getUnreadCount(Long userId) {
        return notificationRepository.countByUserIdAndReadFlagFalse(userId);
    }

    @Transactional
    public NotificationResponse markAsRead(Long notificationId, Long userId, String userRole) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new NotificationNotFoundException("Notification not found with id: " + notificationId));

        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOwner = notification.getUserId().equals(userId);
        if (!isAdmin && !isOwner) {
            throw new ForbiddenException("You do not own this notification");
        }

        notification.setReadFlag(true);
        notification.setReadAt(LocalDateTime.now());
        notification.setStatus(NotificationStatus.READ);

        Notification saved = notificationRepository.save(notification);
        return NotificationResponse.fromEntity(saved);
    }

    @Transactional
    public void markAllAsRead(Long userId) {
        List<Notification> unread = notificationRepository.findByUserIdAndReadFlagFalseOrderBySentAtDesc(userId);
        LocalDateTime now = LocalDateTime.now();
        for (Notification n : unread) {
            n.setReadFlag(true);
            n.setReadAt(now);
            n.setStatus(NotificationStatus.READ);
        }
        notificationRepository.saveAll(unread);
    }

    public List<NotificationResponse> getEventNotifications(Long eventId, String userRole) {
        if (!"ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            throw new ForbiddenException("Organizer or Admin role required");
        }
        return notificationRepository.findByEventIdOrderBySentAtDesc(eventId).stream()
                .map(NotificationResponse::fromEntity)
                .collect(Collectors.toList());
    }
}
