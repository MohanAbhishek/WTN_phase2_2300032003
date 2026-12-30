package com.eventplatform.ticket.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizerReportDto {
    private Long organizerUserId;
    private long totalEventsWithBookings;
    private long totalTicketsSold;
    private long totalCheckedIn;
    private BigDecimal totalRevenue;
    private List<EventBookingReportDto> eventBreakdown;
}
