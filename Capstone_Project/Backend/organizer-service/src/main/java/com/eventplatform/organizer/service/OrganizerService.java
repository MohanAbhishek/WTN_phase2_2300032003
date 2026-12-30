package com.eventplatform.organizer.service;

import com.eventplatform.organizer.client.AuthServiceClient;
import com.eventplatform.organizer.dto.OrganizerProfileRequest;
import com.eventplatform.organizer.dto.OrganizerProfileResponse;
import com.eventplatform.organizer.exception.DuplicateProfileException;
import com.eventplatform.organizer.exception.ProfileNotFoundException;
import com.eventplatform.organizer.model.OrganizerProfile;
import com.eventplatform.organizer.model.VerificationStatus;
import com.eventplatform.organizer.repository.OrganizerProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrganizerService {

    private final OrganizerProfileRepository profileRepository;
    private final AuthServiceClient authServiceClient;

    public OrganizerProfileResponse createProfile(Long userId, OrganizerProfileRequest request) {
        if (profileRepository.existsByUserId(userId)) {
            throw new DuplicateProfileException("Organizer profile already exists for user ID: " + userId);
        }

        OrganizerProfile profile = OrganizerProfile.builder()
                .userId(userId)
                .organizationName(request.getOrganizationName())
                .description(request.getDescription())
                .contactEmail(request.getContactEmail())
                .contactPhone(request.getContactPhone())
                .website(request.getWebsite())
                .city(request.getCity())
                .verificationStatus(VerificationStatus.PENDING)
                .build();

        OrganizerProfile saved = profileRepository.save(profile);
        return OrganizerProfileResponse.fromEntity(saved);
    }

    public OrganizerProfileResponse getProfileByUserId(Long userId) {
        OrganizerProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ProfileNotFoundException("Organizer profile not found for user ID: " + userId));
        return OrganizerProfileResponse.fromEntity(profile);
    }

    public OrganizerProfileResponse updateProfile(Long userId, OrganizerProfileRequest request) {
        OrganizerProfile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ProfileNotFoundException("Organizer profile not found for user ID: " + userId));

        profile.setOrganizationName(request.getOrganizationName());
        profile.setDescription(request.getDescription());
        profile.setContactEmail(request.getContactEmail());
        profile.setContactPhone(request.getContactPhone());
        profile.setWebsite(request.getWebsite());
        profile.setCity(request.getCity());

        OrganizerProfile updated = profileRepository.save(profile);
        return OrganizerProfileResponse.fromEntity(updated);
    }

    public OrganizerProfileResponse getProfileById(Long id) {
        OrganizerProfile profile = profileRepository.findById(id)
                .orElseThrow(() -> new ProfileNotFoundException("Organizer profile not found with ID: " + id));
        return OrganizerProfileResponse.fromEntity(profile);
    }

    public List<OrganizerProfileResponse> listProfiles(VerificationStatus status) {
        List<OrganizerProfile> profiles;
        if (status != null) {
            profiles = profileRepository.findByVerificationStatus(status);
        } else {
            profiles = profileRepository.findAll();
        }
        return profiles.stream()
                .map(OrganizerProfileResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public OrganizerProfileResponse verifyProfile(Long id, boolean verified) {
        OrganizerProfile profile = profileRepository.findById(id)
                .orElseThrow(() -> new ProfileNotFoundException("Organizer profile not found with ID: " + id));

        profile.setVerificationStatus(verified ? VerificationStatus.VERIFIED : VerificationStatus.REJECTED);
        profile.setVerifiedAt(LocalDateTime.now());

        OrganizerProfile updated = profileRepository.save(profile);
        return OrganizerProfileResponse.fromEntity(updated);
    }
}
