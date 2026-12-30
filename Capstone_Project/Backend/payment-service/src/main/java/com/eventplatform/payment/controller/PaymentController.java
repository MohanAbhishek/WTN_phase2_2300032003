package com.eventplatform.payment.controller;

import com.eventplatform.payment.dto.ApiResponse;
import com.eventplatform.payment.dto.PaymentResponse;
import com.eventplatform.payment.dto.ProcessPaymentRequest;
import com.eventplatform.payment.exception.ForbiddenException;
import com.eventplatform.payment.service.PaymentService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/process")
    public ResponseEntity<ApiResponse<PaymentResponse>> processPayment(
            @Valid @RequestBody ProcessPaymentRequest request) {
        PaymentResponse response = paymentService.processPayment(request);
        HttpStatus status = response.getStatus() == com.eventplatform.payment.model.PaymentStatus.SUCCESS
                ? HttpStatus.CREATED
                : HttpStatus.OK;
        return ResponseEntity
                .status(status)
                .body(ApiResponse.success(response, "Payment processed successfully"));
    }

    @PostMapping("/{id}/refund")
    public ResponseEntity<ApiResponse<PaymentResponse>> refundPayment(
            @PathVariable Long id) {
        PaymentResponse response = paymentService.refundPayment(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Payment refunded successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PaymentResponse>> getPaymentById(
            @PathVariable Long id,
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        String role = httpRequest.getHeader("X-User-Role");
        PaymentResponse response = paymentService.getPaymentById(id, userId, role);
        return ResponseEntity.ok(ApiResponse.success(response, "Payment retrieved successfully"));
    }

    @GetMapping("/booking/{bookingId}")
    public ResponseEntity<ApiResponse<PaymentResponse>> getPaymentByBookingId(
            @PathVariable Long bookingId) {
        PaymentResponse response = paymentService.getPaymentByBookingId(bookingId);
        return ResponseEntity.ok(ApiResponse.success(response, "Payment retrieved successfully"));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getMyPayments(
            HttpServletRequest httpRequest) {
        Long userId = extractUserId(httpRequest);
        List<PaymentResponse> response = paymentService.getPaymentsByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success(response, "User payments retrieved successfully"));
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getPaymentsByEvent(
            @PathVariable Long eventId,
            HttpServletRequest httpRequest) {
        String role = httpRequest.getHeader("X-User-Role");
        List<PaymentResponse> response = paymentService.getPaymentsByEventId(eventId, role);
        return ResponseEntity.ok(ApiResponse.success(response, "Event payments retrieved successfully"));
    }

    private Long extractUserId(HttpServletRequest request) {
        String idStr = request.getHeader("X-User-Id");
        if (idStr == null || idStr.isBlank()) {
            throw new ForbiddenException("X-User-Id header is missing");
        }
        return Long.parseLong(idStr);
    }
}
