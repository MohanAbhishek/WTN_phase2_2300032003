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

    public static TicketValidationDto fromEntity(Ticket ticket) {
        return TicketValidationDto.builder()
                .ticketId(ticket.getId())
                .ticketCode(ticket.getTicketCode())
                .bookingReference(ticket.getBooking().getBookingReference())
                .eventId(ticket.getEventId())
                .eventTitle(ticket.getBooking().getEventTitle())
                .organizerUserId(ticket.getBooking().getOrganizerUserId())
                .userId(ticket.getUserId())
                .attendeeName(ticket.getAttendeeName())
                .attendeeEmail(ticket.getAttendeeEmail())
                .status(ticket.getStatus())
                .checkedIn(ticket.getCheckedIn())
                .checkedInAt(ticket.getCheckedInAt())
                .build();
    }
}
