package com.eventplatform.checkin.service;

import com.eventplatform.checkin.client.NotificationServiceClient;
import com.eventplatform.checkin.client.TicketServiceClient;
import com.eventplatform.checkin.dto.*;
import com.eventplatform.checkin.exception.*;
import com.eventplatform.checkin.model.CheckInRecord;
import com.eventplatform.checkin.model.CheckInStatus;
import com.eventplatform.checkin.repository.CheckInRecordRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class CheckInService {

    private final CheckInRecordRepository checkInRecordRepository;
    private final TicketServiceClient ticketServiceClient;
    private final NotificationServiceClient notificationServiceClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Transactional
    public CheckInRecordResponse scanCheckIn(Long userId, String userRole, CheckInScanRequest request) {
        if (!"ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            throw new ForbiddenException("Organizer or Admin role required for check-in");
        }

        String ticketCode = extractTicketCode(request);
        String gateName = request.getGateName() != null && !request.getGateName().isBlank() ? request.getGateName() : "Main Entrance";

        TicketValidationDto ticket = null;
        try {
            ApiResponse<TicketValidationDto> resp = ticketServiceClient.validateTicket(ticketCode);
            if (resp != null && resp.isSuccess() && resp.getData() != null) {
                ticket = resp.getData();
            }
        } catch (Exception e) {
            log.warn("Ticket validation failed for code {}: {}", ticketCode, e.getMessage());
        }

        // 1. Invalid ticket (Not found)
        if (ticket == null) {
            CheckInRecord invalidRecord = CheckInRecord.builder()
                    .ticketCode(ticketCode)
                    .eventId(request.getEventId())
                    .checkedInByUserId(userId)
                    .status(CheckInStatus.INVALID_TICKET)
                    .gateName(gateName)
                    .notes("Ticket not found or invalid")
                    .build();
            checkInRecordRepository.save(invalidRecord);
            throw new CheckInNotFoundException("Ticket not found or invalid with code: " + ticketCode);
        }

        // 2. Ownership check for organizer
        if ("ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            if (ticket.getOrganizerUserId() == null || !ticket.getOrganizerUserId().equals(userId)) {
                throw new ForbiddenException("You can only check in attendees for your own events");
            }
        }

        // 3. Event match check
        if (request.getEventId() != null && !request.getEventId().equals(ticket.getEventId())) {
            CheckInRecord mismatchRecord = CheckInRecord.builder()
                    .ticketCode(ticketCode)
                    .bookingReference(ticket.getBookingReference())
                    .eventId(request.getEventId())
                    .eventTitle(ticket.getEventTitle())
                    .attendeeUserId(ticket.getUserId())
                    .attendeeName(ticket.getAttendeeName())
                    .attendeeEmail(ticket.getAttendeeEmail())
                    .checkedInByUserId(userId)
                    .status(CheckInStatus.EVENT_MISMATCH)
                    .gateName(gateName)
                    .notes("Event ID mismatch. Expected event: " + ticket.getEventId() + ", scanned for: " + request.getEventId())
                    .build();
            checkInRecordRepository.save(mismatchRecord);
            throw new TicketValidationException("Event ID mismatch for ticket: " + ticketCode);
        }

        // 4. Cancelled check
        if ("CANCELLED".equalsIgnoreCase(String.valueOf(ticket.getStatus()))) {
            CheckInRecord cancelledRecord = CheckInRecord.builder()
                    .ticketCode(ticketCode)
                    .bookingReference(ticket.getBookingReference())
                    .eventId(ticket.getEventId())
                    .eventTitle(ticket.getEventTitle())
                    .attendeeUserId(ticket.getUserId())
                    .attendeeName(ticket.getAttendeeName())
                    .attendeeEmail(ticket.getAttendeeEmail())
                    .checkedInByUserId(userId)
                    .status(CheckInStatus.CANCELLED_TICKET)
                    .gateName(gateName)
                    .notes("Ticket is cancelled")
                    .build();
            checkInRecordRepository.save(cancelledRecord);
            throw new TicketValidationException("Cannot check in: Ticket is cancelled");
        }

        // 5. Duplicate check
        if (Boolean.TRUE.equals(ticket.getCheckedIn()) || "USED".equalsIgnoreCase(String.valueOf(ticket.getStatus()))) {
            CheckInRecord prev = checkInRecordRepository.findFirstByTicketCodeAndStatusOrderByCheckedInAtDesc(ticketCode, CheckInStatus.SUCCESS);
            LocalDateTime originalCheckedInAt = prev != null ? prev.getCheckedInAt() : ticket.getCheckedInAt();

            CheckInRecord dupRecord = CheckInRecord.builder()
                    .ticketCode(ticketCode)
                    .bookingReference(ticket.getBookingReference())
                    .eventId(ticket.getEventId())
                    .eventTitle(ticket.getEventTitle())
                    .attendeeUserId(ticket.getUserId())
                    .attendeeName(ticket.getAttendeeName())
                    .attendeeEmail(ticket.getAttendeeEmail())
                    .checkedInByUserId(userId)
                    .status(CheckInStatus.DUPLICATE_ATTEMPT)
                    .gateName(gateName)
                    .notes("Duplicate check-in attempt. Originally checked in at: " + originalCheckedInAt)
                    .build();
            checkInRecordRepository.save(dupRecord);
            throw new TicketValidationException("Duplicate check-in attempt! Ticket was already checked in at " + originalCheckedInAt);
        }

        // 6. Valid ticket -> mark checked in
        try {
            ticketServiceClient.markCheckedIn(ticketCode);
        } catch (Exception e) {
            log.error("Failed to mark ticket {} checked in on ticket-service: {}", ticketCode, e.getMessage());
            throw new TicketValidationException("Failed to update ticket check-in status: " + e.getMessage());
        }

        CheckInRecord successRecord = CheckInRecord.builder()
                .ticketCode(ticketCode)
                .bookingReference(ticket.getBookingReference())
                .eventId(ticket.getEventId())
                .eventTitle(ticket.getEventTitle())
                .attendeeUserId(ticket.getUserId())
                .attendeeName(ticket.getAttendeeName())
                .attendeeEmail(ticket.getAttendeeEmail())
                .checkedInByUserId(userId)
                .status(CheckInStatus.SUCCESS)
                .gateName(gateName)
                .notes("Checked in successfully at " + gateName)
                .build();

        CheckInRecord saved = checkInRecordRepository.save(successRecord);

        // 7. Best-effort notification dispatch
        try {
            SendNotificationRequest notifReq = SendNotificationRequest.builder()
                    .userId(ticket.getUserId())
                    .recipientEmail(ticket.getAttendeeEmail())
                    .recipientName(ticket.getAttendeeName())
                    .eventId(ticket.getEventId())
                    .referenceCode(ticketCode)
                    .type("CHECKIN_CONFIRMED")
                    .channel("EMAIL")
                    .subject("Check-In Confirmed for " + ticket.getEventTitle())
                    .message(String.format("Hello %s, your ticket %s for event '%s' has been successfully checked in at %s.",
                            ticket.getAttendeeName(), ticketCode, ticket.getEventTitle(), gateName))
                    .build();
            notificationServiceClient.sendNotification(notifReq);
        } catch (Exception ex) {
            log.warn("Failed to dispatch check-in confirmation notification for ticket {}: {}", ticketCode, ex.getMessage());
        }

        return CheckInRecordResponse.fromEntity(saved);
    }

    public TicketValidationDto verifyTicket(String ticketCode, Long userId, String userRole) {
        if (!"ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            throw new ForbiddenException("Organizer or Admin role required");
        }

        ApiResponse<TicketValidationDto> resp = ticketServiceClient.validateTicket(ticketCode);
        if (resp == null || !resp.isSuccess() || resp.getData() == null) {
            throw new CheckInNotFoundException("Ticket not found with code: " + ticketCode);
        }

        TicketValidationDto ticket = resp.getData();
        if ("ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            if (ticket.getOrganizerUserId() == null || !ticket.getOrganizerUserId().equals(userId)) {
                throw new ForbiddenException("You can only verify tickets for your own events");
            }
        }

        return ticket;
    }

    public List<CheckInRecordResponse> getEventCheckIns(Long eventId, String statusStr, Long userId, String userRole) {
        if (!"ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            throw new ForbiddenException("Organizer or Admin role required");
        }

        List<CheckInRecord> records;
        if (statusStr != null && !statusStr.isBlank()) {
            try {
                CheckInStatus status = CheckInStatus.valueOf(statusStr.toUpperCase());
                records = checkInRecordRepository.findByEventIdAndStatusOrderByCheckedInAtDesc(eventId, status);
            } catch (IllegalArgumentException e) {
                records = checkInRecordRepository.findByEventIdOrderByCheckedInAtDesc(eventId);
            }
        } else {
            records = checkInRecordRepository.findByEventIdOrderByCheckedInAtDesc(eventId);
        }

        return records.stream()
                .map(CheckInRecordResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public AttendanceSummaryDto getEventAttendanceSummary(Long eventId, Long userId, String userRole) {
        if (!"ROLE_ORGANIZER".equals(userRole) && !"ROLE_ADMIN".equals(userRole)) {
            throw new ForbiddenException("Organizer or Admin role required");
        }

        long successCount = checkInRecordRepository.countByEventIdAndStatus(eventId, CheckInStatus.SUCCESS);
        long duplicateCount = checkInRecordRepository.countByEventIdAndStatus(eventId, CheckInStatus.DUPLICATE_ATTEMPT);
        long invalidCount = checkInRecordRepository.countByEventIdAndStatus(eventId, CheckInStatus.INVALID_TICKET);
        long cancelledCount = checkInRecordRepository.countByEventIdAndStatus(eventId, CheckInStatus.CANCELLED_TICKET);
        long mismatchCount = checkInRecordRepository.countByEventIdAndStatus(eventId, CheckInStatus.EVENT_MISMATCH);

        List<CheckInRecordResponse> recent = checkInRecordRepository.findFirst20ByEventIdOrderByCheckedInAtDesc(eventId).stream()
                .map(CheckInRecordResponse::fromEntity)
                .collect(Collectors.toList());

        return AttendanceSummaryDto.builder()
                .eventId(eventId)
                .totalSuccessfulCheckIns(successCount)
                .duplicateAttemptsBlocked(duplicateCount)
                .invalidAttemptsBlocked(invalidCount)
                .cancelledAttemptsBlocked(cancelledCount)
                .eventMismatchBlocked(mismatchCount)
                .recentCheckIns(recent)
                .build();
    }

    private String extractTicketCode(CheckInScanRequest request) {
        if (request.getTicketCode() != null && !request.getTicketCode().isBlank()) {
            return request.getTicketCode().trim();
        }
        if (request.getQrData() != null && !request.getQrData().isBlank()) {
            String qr = request.getQrData().trim();
            try {
                JsonNode node = objectMapper.readTree(qr);
                if (node.has("ticketCode")) {
                    return node.get("ticketCode").asText();
                }
            } catch (Exception ignored) {
                // Not JSON, treat qrData as raw ticketCode
            }
            return qr;
        }
        throw new TicketValidationException("Either ticketCode or qrData must be provided");
    }
}
