package com.eventplatform.checkin.client;

import com.eventplatform.checkin.dto.ApiResponse;
import com.eventplatform.checkin.dto.TicketValidationDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@FeignClient(name = "ticket-service")
public interface TicketServiceClient {

    @GetMapping("/api/tickets/validate/{ticketCode}")
    ApiResponse<TicketValidationDto> validateTicket(@PathVariable("ticketCode") String ticketCode);

    @PostMapping("/api/tickets/{ticketCode}/mark-checked-in")
    ApiResponse<TicketValidationDto> markCheckedIn(@PathVariable("ticketCode") String ticketCode);
}
