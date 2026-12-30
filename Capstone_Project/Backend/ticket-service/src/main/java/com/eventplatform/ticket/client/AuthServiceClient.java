package com.eventplatform.ticket.client;

import com.eventplatform.ticket.dto.ApiResponse;
import com.eventplatform.ticket.dto.UserSummaryDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "auth-service")
public interface AuthServiceClient {

    @GetMapping("/api/auth/users/{id}")
    ApiResponse<UserSummaryDto> getUserById(@PathVariable("id") Long id);
}
