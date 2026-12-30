package com.eventplatform.organizer.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OrganizerProfileRequest {
    @NotBlank(message = "Organization name is required")
    private String organizationName;

    private String description;

    @NotBlank(message = "Contact email is required")
    @Email(message = "Invalid email format")
    private String contactEmail;

    private String contactPhone;

    private String website;

    private String city;
}
