package com.eventplatform.ticket.dto;

import com.eventplatform.ticket.model.Ticket;
import com.eventplatform.ticket.model.TicketStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketResponse {
    private Long id;
    private String ticketCode;
    private Long eventId;
    private Long userId;
    private String attendeeName;
    private String attendeeEmail;
    private String qrPayload;
    private String qrCodeBase64;
    private TicketStatus status;
    private Boolean checkedIn;
    private LocalDateTime checkedInAt;
    private LocalDateTime issuedAt;

    public static TicketResponse fromEntity(Ticket ticket) {
        return TicketResponse.builder()
                .id(ticket.getId())
                .ticketCode(ticket.getTicketCode())
                .eventId(ticket.getEventId())
                .userId(ticket.getUserId())
                .attendeeName(ticket.getAttendeeName())
                .attendeeEmail(ticket.getAttendeeEmail())
                .qrPayload(ticket.getQrPayload())
                .qrCodeBase64(ticket.getQrCodeBase64())
                .status(ticket.getStatus())
                .checkedIn(ticket.getCheckedIn())
                .checkedInAt(ticket.getCheckedInAt())
                .issuedAt(ticket.getIssuedAt())
                .build();
    }
}
