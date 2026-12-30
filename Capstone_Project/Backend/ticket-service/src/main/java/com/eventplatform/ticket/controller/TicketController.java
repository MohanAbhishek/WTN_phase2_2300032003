package com.eventplatform.ticket.controller;

import com.eventplatform.ticket.dto.*;
import com.eventplatform.ticket.exception.ForbiddenException;
import com.eventplatform.ticket.service.TicketService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    @PostMapping("/book")
    public ResponseEntity<ApiResponse<BookingResponse>> bookEvent(
            @Valid @RequestBody BookEventRequest request,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userEmail = httpRequest.getHeader("X-User-Email");
        String userName = httpRequest.getHeader("X-User-Name");

        BookingResponse response = ticketService.bookEvent(userId, userEmail, userName, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Booking created successfully"));
    }

    @PostMapping("/bookings/{bookingId}/pay")
    public ResponseEntity<ApiResponse<BookingResponse>> payBooking(
            @PathVariable Long bookingId,
            @Valid @RequestBody PayBookingRequest request,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");

        BookingResponse response = ticketService.payBooking(bookingId, userId, userRole, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Payment completed and tickets generated successfully"));
    }

    @PostMapping("/bookings/{bookingId}/cancel")
    public ResponseEntity<ApiResponse<BookingResponse>> cancelBooking(
            @PathVariable Long bookingId,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");

        BookingResponse response = ticketService.cancelBooking(bookingId, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Booking cancelled successfully"));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings(
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        List<BookingResponse> response = ticketService.getMyBookings(userId);
        return ResponseEntity.ok(ApiResponse.success(response, "User bookings retrieved successfully"));
    }

    @GetMapping("/{ticketCode}")
    public ResponseEntity<ApiResponse<TicketResponse>> getTicketByCode(
            @PathVariable String ticketCode,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");
        TicketResponse response = ticketService.getTicketByCode(ticketCode, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Ticket retrieved successfully"));
    }

    @GetMapping(value = "/{ticketCode}/qr", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> getTicketQrPng(
            @PathVariable String ticketCode,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");
        byte[] qrBytes = ticketService.getTicketQrPng(ticketCode, userId, userRole);
        return ResponseEntity
                .status(HttpStatus.OK)
                .contentType(MediaType.IMAGE_PNG)
                .body(qrBytes);
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getEventBookings(
            @PathVariable Long eventId,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");
        List<BookingResponse> response = ticketService.getEventBookings(eventId, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Event bookings retrieved successfully"));
    }

    @GetMapping("/validate/{ticketCode}")
    public ResponseEntity<ApiResponse<TicketValidationDto>> validateTicket(
            @PathVariable String ticketCode) {
        TicketValidationDto response = ticketService.validateTicket(ticketCode);
        return ResponseEntity.ok(ApiResponse.success(response, "Ticket validation info retrieved successfully"));
    }

    @PostMapping("/{ticketCode}/mark-checked-in")
    public ResponseEntity<ApiResponse<TicketValidationDto>> markCheckedIn(
            @PathVariable String ticketCode) {
        TicketValidationDto response = ticketService.markCheckedIn(ticketCode);
        return ResponseEntity.ok(ApiResponse.success(response, "Ticket marked as checked-in successfully"));
    }

    private Long extractUserId(HttpServletRequest request) {
        String idStr = request.getHeader("X-User-Id");
        if (idStr == null || idStr.isBlank()) {
            throw new ForbiddenException("X-User-Id header is missing");
        }
        return Long.parseLong(idStr);
    }
}
