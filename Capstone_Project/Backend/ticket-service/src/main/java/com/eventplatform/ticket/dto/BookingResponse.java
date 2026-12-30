package com.eventplatform.ticket.dto;

import com.eventplatform.ticket.model.Booking;
import com.eventplatform.ticket.model.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponse {
    private Long id;
    private String bookingReference;
    private Long eventId;
    private String eventTitle;
    private LocalDateTime eventStartTime;
    private String venueName;
    private Long organizerUserId;
    private Long userId;
    private String attendeeName;
    private String attendeeEmail;
    private Integer quantity;
    private BigDecimal unitPrice;
    private BigDecimal totalAmount;
    private BookingStatus status;
    private Long paymentId;
    private String transactionId;
    private List<TicketResponse> tickets;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static BookingResponse fromEntity(Booking booking) {
        List<TicketResponse> ticketResponses = booking.getTickets() != null
                ? booking.getTickets().stream().map(TicketResponse::fromEntity).collect(Collectors.toList())
                : List.of();

        return BookingResponse.builder()
                .id(booking.getId())
                .bookingReference(booking.getBookingReference())
                .eventId(booking.getEventId())
                .eventTitle(booking.getEventTitle())
                .eventStartTime(booking.getEventStartTime())
                .venueName(booking.getVenueName())
                .organizerUserId(booking.getOrganizerUserId())
                .userId(booking.getUserId())
                .attendeeName(booking.getAttendeeName())
                .attendeeEmail(booking.getAttendeeEmail())
                .quantity(booking.getQuantity())
                .unitPrice(booking.getUnitPrice())
                .totalAmount(booking.getTotalAmount())
                .status(booking.getStatus())
                .paymentId(booking.getPaymentId())
                .transactionId(booking.getTransactionId())
                .tickets(ticketResponses)
                .createdAt(booking.getCreatedAt())
                .updatedAt(booking.getUpdatedAt())
                .build();
    }
}
