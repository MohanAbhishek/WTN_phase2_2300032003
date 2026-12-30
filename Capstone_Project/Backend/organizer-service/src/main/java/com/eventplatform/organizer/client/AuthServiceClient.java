package com.eventplatform.organizer.client;

import com.eventplatform.organizer.dto.ApiResponse;
import com.eventplatform.organizer.dto.UserSummaryDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "auth-service")
public interface AuthServiceClient {

    @GetMapping("/api/auth/users/{id}")
    ApiResponse<UserSummaryDto> getUserById(@PathVariable("id") Long id);
}
