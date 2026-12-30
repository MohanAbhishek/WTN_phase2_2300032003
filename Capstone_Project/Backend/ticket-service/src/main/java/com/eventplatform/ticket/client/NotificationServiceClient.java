package com.eventplatform.ticket.client;

import com.eventplatform.ticket.dto.ApiResponse;
import com.eventplatform.ticket.dto.SendNotificationRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "notification-service")
public interface NotificationServiceClient {

    @PostMapping("/api/notifications/send")
    ApiResponse<Object> sendNotification(@RequestBody SendNotificationRequest request);
}
