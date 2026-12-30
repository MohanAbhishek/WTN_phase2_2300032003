package com.eventplatform.event.client;

import com.eventplatform.event.dto.ApiResponse;
import com.eventplatform.event.dto.OrganizerSummaryDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "organizer-service")
public interface OrganizerServiceClient {

    @GetMapping("/api/organizers/by-user/{userId}")
    ApiResponse<OrganizerSummaryDto> getProfileByUserId(@PathVariable("userId") Long userId);
}
