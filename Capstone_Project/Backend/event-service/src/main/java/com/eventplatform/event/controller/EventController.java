package com.eventplatform.event.controller;

import com.eventplatform.event.dto.*;
import com.eventplatform.event.exception.ForbiddenException;
import com.eventplatform.event.model.EventStatus;
import com.eventplatform.event.service.EventService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<EventResponse>>> searchEvents(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) EventStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime upcomingFrom,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "startTime") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {

        Sort sort = direction.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        PagedResponse<EventResponse> events = eventService.searchEvents(
                search, categoryId, city, maxPrice, status, upcomingFrom, pageable);
        return ResponseEntity.ok(ApiResponse.success(events, "Events retrieved successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EventResponse>> getEventById(@PathVariable Long id) {
        EventResponse event = eventService.getEventById(id);
        return ResponseEntity.ok(ApiResponse.success(event, "Event retrieved successfully"));
    }

    @GetMapping("/organizer/me")
    public ResponseEntity<ApiResponse<List<EventResponse>>>> getMyEvents(HttpServletRequest httpRequest) {
        requireOrganizerRole(httpRequest);
        Long userId = extractUserId(httpRequest);
        List<EventResponse> events = eventService.getEventsByOrganizer(userId);
        return ResponseEntity.ok(ApiResponse.success(events, "Organizer events retrieved successfully"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<EventResponse>> createEvent(
            @Valid @RequestBody EventRequest request,
            HttpServletRequest httpRequest) {
        requireOrganizerRole(httpRequest);
        Long userId = extractUserId(httpRequest);
        EventResponse event = eventService.createEvent(userId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(event, "Event created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<EventResponse>> updateEvent(
            @PathVariable Long id,
            @Valid @RequestBody EventRequest request,
            HttpServletRequest httpRequest) {
        String role = httpRequest.getHeader("X-User-Role");
        Long userId = extractUserId(httpRequest);
        EventResponse event = eventService.updateEvent(userId, id, request, role);
        return ResponseEntity.ok(ApiResponse.success(event, "Event updated successfully"));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<EventResponse>> updateEventStatus(
            @PathVariable Long id,
            @RequestBody java.util.Map<String, String> requestMap,
            HttpServletRequest httpRequest) {
        String role = httpRequest.getHeader("X-User-Role");
        Long userId = extractUserId(httpRequest);
        EventStatus status = EventStatus.valueOf(requestMap.get("status"));
        EventResponse event = eventService.updateEventStatus(userId, id, status, role);
        return ResponseEntity.ok(ApiResponse.success(event, "Event status updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEvent(
            @PathVariable Long id,
            HttpServletRequest httpRequest) {
        String role = httpRequest.getHeader("X-User-Role");
        Long userId = extractUserId(httpRequest);
        eventService.deleteEvent(userId, id, role);
        return ResponseEntity.ok(ApiResponse.success("Event deleted successfully"));
    }

    @PostMapping("/{id}/seats/reserve")
    public ResponseEntity<ApiResponse<Boolean>> reserveSeats(
            @PathVariable Long id,
            @Valid @RequestBody SeatReserveRequest request) {
        boolean success = eventService.reserveSeats(id, request.getQuantity());
        return ResponseEntity.ok(ApiResponse.success(success, "Seats reserved successfully"));
    }

    @PostMapping("/{id}/seats/release")
    public ResponseEntity<ApiResponse<Boolean>> releaseSeats(
            @PathVariable Long id,
            @Valid @RequestBody SeatReleaseRequest request) {
        boolean success = eventService.releaseSeats(id, request.getQuantity());
        return ResponseEntity.ok(ApiResponse.success(success, "Seats released successfully"));
    }

    private void requireOrganizerRole(HttpServletRequest request) {
        String role = request.getHeader("X-User-Role");
        if (!"ROLE_ORGANIZER".equals(role) && !"ROLE_ADMIN".equals(role)) {
            throw new ForbiddenException("Organizer role required");
        }
    }

    private Long extractUserId(HttpServletRequest request) {
        String id = request.getHeader("X-User-Id");
        if (id == null || id.isBlank()) {
            throw new ForbiddenException("X-User-Id header is missing");
        }
        return Long.parseLong(id);
    }
}
