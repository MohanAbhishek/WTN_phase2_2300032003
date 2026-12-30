package com.eventplatform.ticket.controller;

import com.eventplatform.ticket.dto.ApiResponse;
import com.eventplatform.ticket.dto.EventBookingReportDto;
import com.eventplatform.ticket.dto.OrganizerReportDto;
import com.eventplatform.ticket.exception.ForbiddenException;
import com.eventplatform.ticket.service.ReportService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/bookings/event/{eventId}")
    public ResponseEntity<ApiResponse<EventBookingReportDto>> getEventBookingReport(
            @PathVariable Long eventId,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");
        EventBookingReportDto report = reportService.getEventBookingReport(eventId, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(report, "Event booking report retrieved successfully"));
    }

    @GetMapping("/bookings/organizer/me")
    public ResponseEntity<ApiResponse<OrganizerReportDto>> getOrganizerReport(
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");
        OrganizerReportDto report = reportService.getOrganizerReport(userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(report, "Organizer report retrieved successfully"));
    }

    private Long extractUserId(HttpServletRequest request) {
        String idStr = request.getHeader("X-User-Id");
        if (idStr == null || idStr.isBlank()) {
            throw new ForbiddenException("X-User-Id header is missing");
        }
        return Long.parseLong(idStr);
    }
}
