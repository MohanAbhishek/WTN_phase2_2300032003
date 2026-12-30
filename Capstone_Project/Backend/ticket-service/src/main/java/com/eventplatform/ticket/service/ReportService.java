package com.eventplatform.ticket.service;

import com.eventplatform.ticket.client.EventServiceClient;
import com.eventplatform.ticket.dto.*;
import com.eventplatform.ticket.exception.ForbiddenException;
import com.eventplatform.ticket.model.Booking;
import com.eventplatform.ticket.model.BookingStatus;
import com.eventplatform.ticket.model.Ticket;
import com.eventplatform.ticket.model.TicketStatus;
import com.eventplatform.ticket.repository.BookingRepository;
import com.eventplatform.ticket.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final BookingRepository bookingRepository;
    private final TicketRepository ticketRepository;
    private final EventServiceClient eventServiceClient;

    public EventBookingReportDto getEventBookingReport(Long eventId, Long userId, String userRole) {
        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOrganizer = "ROLE_ORGANIZER".equals(userRole);
        if (!isAdmin && !isOrganizer) {
            throw new ForbiddenException("Organizer or Admin role required");
        }

        EventResponse event = null;
        try {
            ApiResponse<EventResponse> eventResp = eventServiceClient.getEventById(eventId);
            if (eventResp != null && eventResp.isSuccess()) {
                event = eventResp.getData();
            }
        } catch (Exception ignored) {}

        if (isOrganizer && !isAdmin && event != null && !event.getOrganizerUserId().equals(userId)) {
            throw new ForbiddenException("You do not own this event");
        }

        String eventTitle = event != null ? event.getTitle() : "Event #" + eventId;

        List<Booking> bookings = bookingRepository.findByEventIdOrderByCreatedAtDesc(eventId);
        List<Ticket> tickets = ticketRepository.findByEventIdOrderByIssuedAtDesc(eventId);

        long totalBookings = bookings.size();
        long confirmedBookings = bookings.stream().filter(b -> b.getStatus() == BookingStatus.CONFIRMED).count();
        long cancelledBookings = bookings.stream().filter(b -> b.getStatus() == BookingStatus.CANCELLED).count();
        long totalTicketsIssued = tickets.stream().filter(t -> t.getStatus() != TicketStatus.CANCELLED).count();
        long checkedInTickets = tickets.stream().filter(t -> Boolean.TRUE.equals(t.getCheckedIn())).count();

        double attendanceRate = totalTicketsIssued > 0
                ? ((double) checkedInTickets / totalTicketsIssued) * 100.0
                : 0.0;
        attendanceRate = BigDecimal.valueOf(attendanceRate).setScale(2, RoundingMode.HALF_UP).doubleValue();

        BigDecimal totalRevenue = bookings.stream()
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED)
                .map(Booking::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        List<AttendeeSummaryDto> attendeeSummaries = new ArrayList<>();
        for (Booking b : bookings) {
            if (b.getStatus() == BookingStatus.CONFIRMED) {
                attendeeSummaries.add(AttendeeSummaryDto.builder()
                        .bookingId(b.getId())
                        .bookingReference(b.getBookingReference())
                        .userId(b.getUserId())
                        .attendeeName(b.getAttendeeName())
                        .attendeeEmail(b.getAttendeeEmail())
                        .quantity(b.getQuantity())
                        .totalAmount(b.getTotalAmount())
                        .bookingStatus(b.getStatus().name())
                        .bookedAt(b.getCreatedAt())
                        .build());
            }
        }

        return EventBookingReportDto.builder()
                .eventId(eventId)
                .eventTitle(eventTitle)
                .totalBookings(totalBookings)
                .confirmedBookings(confirmedBookings)
                .cancelledBookings(cancelledBookings)
                .totalTicketsIssued(totalTicketsIssued)
                .checkedInTickets(checkedInTickets)
                .attendanceRatePercent(attendanceRate)
                .totalRevenue(totalRevenue)
                .attendees(attendeeSummaries)
                .build();
    }

    public OrganizerReportDto getOrganizerReport(Long organizerUserId, String userRole) {
        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOrganizer = "ROLE_ORGANIZER".equals(userRole);
        if (!isAdmin && !isOrganizer) {
            throw new ForbiddenException("Organizer or Admin role required");
        }

        List<Booking> bookings = bookingRepository.findByOrganizerUserIdOrderByCreatedAtDesc(organizerUserId);

        // Group by eventId
        Map<Long, List<Booking>> bookingsByEvent = bookings.stream()
                .collect(Collectors.groupingBy(Booking::getEventId));

        List<EventBookingReportDto> eventBreakdown = new ArrayList<>();
        long totalTicketsSold = 0;
        long totalCheckedIn = 0;
        BigDecimal totalRevenue = BigDecimal.ZERO;

        for (Map.Entry<Long, List<Booking>> entry : bookingsByEvent.entrySet()) {
            Long eventId = entry.getKey();
            EventBookingReportDto eventReport = getEventBookingReport(eventId, organizerUserId, userRole);
            eventBreakdown.add(eventReport);
            totalTicketsSold += eventReport.getTotalTicketsIssued();
            totalCheckedIn += eventReport.getCheckedInTickets();
            if (eventReport.getTotalRevenue() != null) {
                totalRevenue = totalRevenue.add(eventReport.getTotalRevenue());
            }
        }

        return OrganizerReportDto.builder()
                .organizerUserId(organizerUserId)
                .totalEventsWithBookings(bookingsByEvent.size())
                .totalTicketsSold(totalTicketsSold)
                .totalCheckedIn(totalCheckedIn)
                .totalRevenue(totalRevenue)
                .eventBreakdown(eventBreakdown)
                .build();
    }
}
