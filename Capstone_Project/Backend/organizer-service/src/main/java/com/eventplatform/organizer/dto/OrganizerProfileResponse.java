package com.eventplatform.organizer.dto;

import com.eventplatform.organizer.model.VerificationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizerProfileResponse {
    private Long id;
    private String organizationName;
    private String description;
    private String contactEmail;
    private String contactPhone;
    private String website;
    private String city;
    private VerificationStatus verificationStatus;
    private String verifiedAt; // ISO string format

    public static OrganizerProfileResponse fromEntity(com.eventplatform.organizer.model.OrganizerProfile profile) {
        return OrganizerProfileResponse.builder()
                .id(profile.getId())
                .organizationName(profile.getOrganizationName())
                .description(profile.getDescription())
                .contactEmail(profile.getContactEmail())
                .contactPhone(profile.getContactPhone())
                .website(profile.getWebsite())
                .city(profile.getCity())
                .verificationStatus(profile.getVerificationStatus())
                .verifiedAt(profile.getVerifiedAt() != null ? profile.getVerifiedAt().toString() : null)
                .build();
    }
}