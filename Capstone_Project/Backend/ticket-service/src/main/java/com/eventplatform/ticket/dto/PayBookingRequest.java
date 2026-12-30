package com.eventplatform.ticket.dto;

import com.eventplatform.ticket.model.PaymentMethod;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PayBookingRequest {
    @NotNull(message = "Payment method is required")
    private PaymentMethod paymentMethod;

    private String paymentDetails;

    @Builder.Default
    private Boolean simulateFailure = false;
}
