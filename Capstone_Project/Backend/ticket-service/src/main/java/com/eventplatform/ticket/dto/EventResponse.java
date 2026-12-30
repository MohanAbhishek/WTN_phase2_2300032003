package com.eventplatform.ticket.dto;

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
public class EventResponse {
    private Long id;
    private Long organizerUserId;
    private Long organizerProfileId;
    private String organizerName;
    private Object category;
    private String title;
    private String description;
    private String venueName;
    private String venueAddress;
    private String city;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private BigDecimal ticketPrice;
    private Integer totalCapacity;
    private Integer availableSeats;
    private String bannerUrl;
    private String status;
    private Long version;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
