package com.eventplatform.ticket.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendeeSummaryDto {
    private Long bookingId;
    private String bookingReference;
    private Long userId;
    private String attendeeName;
    private String attendeeEmail;
    private Integer quantity;
    private BigDecimal totalAmount;
    private String bookingStatus;
    private LocalDateTime bookedAt;
}
