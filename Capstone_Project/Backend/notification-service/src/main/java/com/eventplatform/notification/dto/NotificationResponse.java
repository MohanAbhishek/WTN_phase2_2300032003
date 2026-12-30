package com.eventplatform.notification.dto;

import com.eventplatform.notification.model.Notification;
import com.eventplatform.notification.model.NotificationChannel;
import com.eventplatform.notification.model.NotificationStatus;
import com.eventplatform.notification.model.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationResponse {
    private Long id;
    private Long userId;
    private String recipientEmail;
    private String recipientName;
    private Long eventId;
    private String referenceCode;
    private NotificationType type;
    private NotificationChannel channel;
    private String subject;
    private String message;
    private NotificationStatus status;
    private Boolean readFlag;
    private LocalDateTime sentAt;
    private LocalDateTime readAt;

    public static NotificationResponse fromEntity(Notification notification) {
        return NotificationResponse.builder()
                .id(notification.getId())
                .userId(notification.getUserId())
                .recipientEmail(notification.getRecipientEmail())
                .recipientName(notification.getRecipientName())
                .eventId(notification.getEventId())
                .referenceCode(notification.getReferenceCode())
                .type(notification.getType())
                .channel(notification.getChannel())
                .subject(notification.getSubject())
                .message(notification.getMessage())
                .status(notification.getStatus())
                .readFlag(notification.getReadFlag())
                .sentAt(notification.getSentAt())
                .readAt(notification.getReadAt())
                .build();
    }
}
