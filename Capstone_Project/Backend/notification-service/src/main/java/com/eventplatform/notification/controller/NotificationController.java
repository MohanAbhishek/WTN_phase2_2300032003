package com.eventplatform.notification.controller;

import com.eventplatform.notification.dto.ApiResponse;
import com.eventplatform.notification.dto.NotificationResponse;
import com.eventplatform.notification.dto.SendNotificationRequest;
import com.eventplatform.notification.exception.ForbiddenException;
import com.eventplatform.notification.service.NotificationService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @PostMapping("/send")
    public ResponseEntity<ApiResponse<NotificationResponse>> sendNotification(
            @Valid @RequestBody SendNotificationRequest request) {
        NotificationResponse response = notificationService.sendNotification(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Notification sent and logged successfully"));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> getMyNotifications(
            @RequestParam(required = false, defaultValue = "false") boolean unreadOnly,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        List<NotificationResponse> response = notificationService.getUserNotifications(userId, unreadOnly);
        return ResponseEntity.ok(ApiResponse.success(response, "User notifications retrieved successfully"));
    }

    @GetMapping("/my/unread-count")
    public ResponseEntity<ApiResponse<Map<String, Long>>> getUnreadCount(
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        long count = notificationService.getUnreadCount(userId);
        return ResponseEntity.ok(ApiResponse.success(Map.of("unreadCount", count), "Unread notification count retrieved successfully"));
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<ApiResponse<NotificationResponse>> markAsRead(
            @PathVariable Long id,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String userRole = httpRequest.getHeader("X-User-Role");
        NotificationResponse response = notificationService.markAsRead(id, userId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Notification marked as read successfully"));
    }

    @PatchMapping("/my/read-all")
    public ResponseEntity<ApiResponse<Void>> markAllAsRead(
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        notificationService.markAllAsRead(userId);
        return ResponseEntity.ok(ApiResponse.success("All notifications marked as read successfully"));
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> getEventNotifications(
            @PathVariable Long eventId,
            HttpServletRequest httpRequest) {
        String userRole = httpRequest.getHeader("X-User-Role");
        List<NotificationResponse> response = notificationService.getEventNotifications(eventId, userRole);
        return ResponseEntity.ok(ApiResponse.success(response, "Event notifications retrieved successfully"));
    }

    private Long extractUserId(HttpServletRequest request) {
        String idStr = request.getHeader("X-User-Id");
        if (idStr == null || idStr.isBlank()) {
            throw new ForbiddenException("X-User-Id header is missing");
        }
        return Long.parseLong(idStr);
    }
}
