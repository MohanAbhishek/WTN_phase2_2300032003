package com.eventplatform.notification.dto;

import com.eventplatform.notification.model.NotificationChannel;
import com.eventplatform.notification.model.NotificationType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SendNotificationRequest {

    @NotNull(message = "User ID is required")
    private Long userId;

    @NotBlank(message = "Recipient email is required")
    @Email(message = "Invalid email format")
    private String recipientEmail;

    private String recipientName;

    private Long eventId;

    private String referenceCode;

    @NotNull(message = "Notification type is required")
    private NotificationType type;

    @Builder.Default
    private NotificationChannel channel = NotificationChannel.EMAIL;

    @NotBlank(message = "Subject is required")
    private String subject;

    @NotBlank(message = "Message is required")
    private String message;
}
