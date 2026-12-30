package com.eventplatform.ticket.client;

import com.eventplatform.ticket.dto.ApiResponse;
import com.eventplatform.ticket.dto.PaymentResponse;
import com.eventplatform.ticket.dto.ProcessPaymentRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "payment-service")
public interface PaymentServiceClient {

    @PostMapping("/api/payments/process")
    ApiResponse<PaymentResponse> processPayment(@RequestBody ProcessPaymentRequest request);

    @PostMapping("/api/payments/{id}/refund")
    ApiResponse<PaymentResponse> refundPayment(@PathVariable("id") Long id);
}
