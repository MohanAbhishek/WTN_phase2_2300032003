package com.eventplatform.ticket.client;

import com.eventplatform.ticket.dto.ApiResponse;
import com.eventplatform.ticket.dto.EventResponse;
import com.eventplatform.ticket.dto.SeatReleaseRequest;
import com.eventplatform.ticket.dto.SeatReserveRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "event-service")
public interface EventServiceClient {

    @GetMapping("/api/events/{id}")
    ApiResponse<EventResponse> getEventById(@PathVariable("id") Long id);

    @PostMapping("/api/events/{id}/seats/reserve")
    ApiResponse<Boolean> reserveSeats(@PathVariable("id") Long id, @RequestBody SeatReserveRequest request);

    @PostMapping("/api/events/{id}/seats/release")
    ApiResponse<Boolean> releaseSeats(@PathVariable("id") Long id, @RequestBody SeatReleaseRequest request);
}
