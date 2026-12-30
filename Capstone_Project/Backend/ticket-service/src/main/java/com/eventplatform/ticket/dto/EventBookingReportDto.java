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
public class EventBookingReportDto {
    private Long eventId;
    private String eventTitle;
    private long totalBookings;
    private long confirmedBookings;
    private long cancelledBookings;
    private long totalTicketsIssued;
    private long checkedInTickets;
    private double attendanceRatePercent;
    private BigDecimal totalRevenue;
    private List<AttendeeSummaryDto> attendees;
}
