package com.eventplatform.payment.service;

import com.eventplatform.payment.dto.PaymentResponse;
import com.eventplatform.payment.dto.ProcessPaymentRequest;
import com.eventplatform.payment.exception.ForbiddenException;
import com.eventplatform.payment.exception.PaymentConflictException;
import com.eventplatform.payment.exception.PaymentNotFoundException;
import com.eventplatform.payment.model.Payment;
import com.eventplatform.payment.model.PaymentStatus;
import com.eventplatform.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;

    @Transactional
    public PaymentResponse processPayment(ProcessPaymentRequest request) {
        if (request.getAmount() == null || request.getAmount().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Amount cannot be negative");
        }

        String transactionId = generateTransactionId();

        PaymentStatus status;
        String failureReason = null;
        LocalDateTime paidAt = null;

        if (Boolean.TRUE.equals(request.getSimulateFailure())) {
            status = PaymentStatus.FAILED;
            failureReason = "Payment declined by gateway simulation";
        } else {
            status = PaymentStatus.SUCCESS;
            paidAt = LocalDateTime.now();
        }

        Payment payment = Payment.builder()
                .transactionId(transactionId)
                .bookingId(request.getBookingId())
                .bookingReference(request.getBookingReference())
                .userId(request.getUserId())
                .eventId(request.getEventId())
                .amount(request.getAmount())
                .currency("INR")
                .paymentMethod(request.getPaymentMethod())
                .paymentDetails(request.getPaymentDetails())
                .status(status)
                .failureReason(failureReason)
                .paidAt(paidAt)
                .build();

        Payment saved = paymentRepository.save(payment);
        return PaymentResponse.fromEntity(saved);
    }

    @Transactional
    public PaymentResponse refundPayment(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new PaymentNotFoundException("Payment not found with id: " + id));

        if (payment.getStatus() != PaymentStatus.SUCCESS) {
            throw new PaymentConflictException("Only SUCCESS payments can be refunded. Current status: " + payment.getStatus());
        }

        payment.setStatus(PaymentStatus.REFUNDED);
        payment.setRefundedAt(LocalDateTime.now());

        Payment saved = paymentRepository.save(payment);
        return PaymentResponse.fromEntity(saved);
    }

    public PaymentResponse getPaymentById(Long id, Long currentUserId, String role) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new PaymentNotFoundException("Payment not found with id: " + id));

        boolean isAdmin = "ROLE_ADMIN".equals(role);
        boolean isOwner = payment.getUserId().equals(currentUserId);

        if (!isAdmin && !isOwner) {
            throw new ForbiddenException("You do not have permission to access this payment");
        }

        return PaymentResponse.fromEntity(payment);
    }

    public PaymentResponse getPaymentByBookingId(Long bookingId) {
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new PaymentNotFoundException("Payment not found for booking id: " + bookingId));
        return PaymentResponse.fromEntity(payment);
    }

    public List<PaymentResponse> getPaymentsByUserId(Long userId) {
        return paymentRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(PaymentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<PaymentResponse> getPaymentsByEventId(Long eventId, String role) {
        if (!"ROLE_ORGANIZER".equals(role) && !"ROLE_ADMIN".equals(role)) {
            throw new ForbiddenException("Organizer or Admin role required to view event payments");
        }
        return paymentRepository.findByEventIdOrderByCreatedAtDesc(eventId).stream()
                .map(PaymentResponse::fromEntity)
                .collect(Collectors.toList());
    }

    private String generateTransactionId() {
        String datePart = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String uuidPart = UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
        return "TXN-" + datePart + "-" + uuidPart;
    }
}
