package com.eventplatform.payment.dto;

import com.eventplatform.payment.model.Payment;
import com.eventplatform.payment.model.PaymentMethod;
import com.eventplatform.payment.model.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentResponse {

    private Long id;
    private String transactionId;
    private Long bookingId;
    private String bookingReference;
    private Long userId;
    private Long eventId;
    private BigDecimal amount;
    private String currency;
    private PaymentMethod paymentMethod;
    private String paymentDetails;
    private PaymentStatus status;
    private String failureReason;
    private LocalDateTime paidAt;
    private LocalDateTime refundedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static PaymentResponse fromEntity(Payment payment) {
        return PaymentResponse.builder()
                .id(payment.getId())
                .transactionId(payment.getTransactionId())
                .bookingId(payment.getBookingId())
                .bookingReference(payment.getBookingReference())
                .userId(payment.getUserId())
                .eventId(payment.getEventId())
                .amount(payment.getAmount())
                .currency(payment.getCurrency())
                .paymentMethod(payment.getPaymentMethod())
                .paymentDetails(payment.getPaymentDetails())
                .status(payment.getStatus())
                .failureReason(payment.getFailureReason())
                .paidAt(payment.getPaidAt())
                .refundedAt(payment.getRefundedAt())
                .createdAt(payment.getCreatedAt())
                .updatedAt(payment.getUpdatedAt())
                .build();
    }
}
