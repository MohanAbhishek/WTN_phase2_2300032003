package com.eventplatform.checkin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SendNotificationRequest {
    private Long userId;
    private String recipientEmail;
    private String recipientName;
    private Long eventId;
    private String referenceCode;
    private String type;
    @Builder.Default
    private String channel = "EMAIL";
    private String subject;
    private String message;
}
