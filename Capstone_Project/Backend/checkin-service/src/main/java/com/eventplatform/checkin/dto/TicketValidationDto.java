package com.eventplatform.checkin.dto;

import com.eventplatform.checkin.model.TicketStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketValidationDto {
    private Long ticketId;
    private String ticketCode;
    private String bookingReference;
    private Long eventId;
    private String eventTitle;
    private Long organizerUserId;
    private Long userId;
    private String attendeeName;
    private String attendeeEmail;
    private TicketStatus status;
    private Boolean checkedIn;
    private LocalDateTime checkedInAt;
}
