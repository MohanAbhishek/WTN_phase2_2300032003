package com.eventplatform.checkin.controller;

import com.eventplatform.checkin.dto.*;
import com.eventplatform.checkin.exception.ForbiddenException;
import com.eventplatform.checkin.service.CheckInService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/checkins")
@RequiredArgsConstructor
public class CheckInController {

    private final CheckInService checkInService;

    @PostMapping("/scan")
    public ResponseEntity<ApiResponse<CheckInRecordResponse>> scanCheckIn(
            @Valid @RequestBody CheckInScanRequest request,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = extractUserRole(httpRequest);

        CheckInRecordResponse response = checkInService.scanCheckIn(userId, userRole, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Check-in processed successfully"));
    }

    @GetMapping("/verify/{ticketCode}")
    public ResponseEntity<ApiResponse<TicketValidationDto>> verifyTicket(
            @PathVariable String ticketCode,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = extractUserRole(httpRequest);

        TicketValidationDto response = checkInService.verifyTicket(ticketCode, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Ticket verification retrieved successfully"));
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<ApiResponse<List<CheckInRecordResponse>>> getEventCheckIns(
            @PathVariable Long eventId,
            @RequestParam(required = false) String status,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = extractUserRole(httpRequest);

        List<CheckInRecordResponse> response = checkInService.getEventCheckIns(eventId, status, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Event check-in records retrieved successfully"));
    }

    @GetMapping("/event/{eventId}/attendance")
    public ResponseEntity<ApiResponse<AttendanceSummaryDto>> getEventAttendanceSummary(
            @PathVariable Long eventId,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = extractUserRole(httpRequest);

        AttendanceSummaryDto response = checkInService.getEventAttendanceSummary(eventId, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Event attendance summary retrieved successfully"));
    }

    private Long extractUserId(HttpServletRequest request) {
        String idStr = request.getHeader("X-User-Id");
        if (idStr == null || idStr.isBlank()) {
            throw new ForbiddenException("X-User-Id header is missing");
        }
        return Long.parseLong(idStr);
    }

    private String extractUserRole(HttpServletRequest request) {
        String role = request.getHeader("X-User-Role");
        if (role == null || role.isBlank()) {
            throw new ForbiddenException("X-User-Role header is missing");
        }
        return role;
    }
}
