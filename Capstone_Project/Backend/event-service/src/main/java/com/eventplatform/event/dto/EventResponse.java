package com.eventplatform.event.dto;

import com.eventplatform.event.model.Event;
import com.eventplatform.event.model.EventStatus;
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
    private CategoryResponse category;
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
    private EventStatus status;
    private Long version;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static EventResponse fromEntity(Event event) {
        return EventResponse.builder()
                .id(event.getId())
                .organizerUserId(event.getOrganizerUserId())
                .organizerProfileId(event.getOrganizerProfileId())
                .organizerName(event.getOrganizerName())
                .category(event.getCategory() != null ? CategoryResponse.fromEntity(event.getCategory()) : null)
                .title(event.getTitle())
                .description(event.getDescription())
                .venueName(event.getVenueName())
                .venueAddress(event.getVenueAddress())
                .city(event.getCity())
                .startTime(event.getStartTime())
                .endTime(event.getEndTime())
                .ticketPrice(event.getTicketPrice())
                .totalCapacity(event.getTotalCapacity())
                .availableSeats(event.getAvailableSeats())
                .bannerUrl(event.getBannerUrl())
                .status(event.getStatus())
                .version(event.getVersion())
                .createdAt(event.getCreatedAt())
                .updatedAt(event.getUpdatedAt())
                .build();
    }
}
