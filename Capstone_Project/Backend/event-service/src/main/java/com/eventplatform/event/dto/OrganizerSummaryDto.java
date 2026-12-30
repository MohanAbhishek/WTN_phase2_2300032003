package com.eventplatform.event.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizerSummaryDto {
    private Long id;
    private Long userId;
    private String organizationName;
    private String description;
    private String contactEmail;
    private String contactPhone;
    private String website;
    private String city;
    private String verificationStatus;
    private LocalDateTime verifiedAt;
}
