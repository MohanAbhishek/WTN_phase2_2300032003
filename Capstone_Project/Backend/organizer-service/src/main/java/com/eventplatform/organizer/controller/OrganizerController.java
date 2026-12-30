package com.eventplatform.organizer.controller;

import com.eventplatform.organizer.dto.ApiResponse;
import com.eventplatform.organizer.dto.OrganizerProfileRequest;
import com.eventplatform.organizer.dto.OrganizerProfileResponse;
import com.eventplatform.organizer.exception.ForbiddenException;
import com.eventplatform.organizer.exception.ProfileNotFoundException;
import com.eventplatform.organizer.model.VerificationStatus;
import com.eventplatform.organizer.service.OrganizerService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/organizers")
@RequiredArgsConstructor
public class OrganizerController {

    private final OrganizerService organizerService;

    @PostMapping("/profile")
    public ResponseEntity<ApiResponse<OrganizerProfileResponse>> createProfile(
            @Valid @RequestBody OrganizerProfileRequest request,
            HttpServletRequest httpRequest) {
        requireOrganizerRole(httpRequest);
        Long userId = extractUserId(httpRequest);
        OrganizerProfileResponse response = organizerService.createProfile(userId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Organizer profile created"));
    }

    @GetMapping("/profile/me")
    public ResponseEntity<ApiResponse<OrganizerProfileResponse>> getMyProfile(HttpServletRequest httpRequest) {
        requireOrganizerRole(httpRequest);
        Long userId = extractUserId(httpRequest);
        OrganizerProfileResponse response = organizerService.getProfileByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success(response, "Organizer profile retrieved"));
    }

    @PutMapping("/profile/me")
    public ResponseEntity<ApiResponse<OrganizerProfileResponse>> updateMyProfile(
            @Valid @RequestBody OrganizerProfileRequest request,
            HttpServletRequest httpRequest) {
        requireOrganizerRole(httpRequest);
        Long userId = extractUserId(httpRequest);
        OrganizerProfileResponse response = organizerService.updateProfile(userId, request);
        return ResponseEntity.ok(ApiResponse.success(response, "Organizer profile updated"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<OrganizerProfileResponse>> getProfileById(@PathVariable Long id) {
        OrganizerProfileResponse response = organizerService.getProfileById(id);
        return ResponseEntity.ok(ApiResponse.success(response, "Organizer profile retrieved"));
    }

    @GetMapping("/by-user/{userId}")
    public ResponseEntity<ApiResponse<OrganizerProfileResponse>> getProfileByUserId(@PathVariable Long userId) {
        OrganizerProfileResponse response = organizerService.getProfileByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success(response, "Organizer profile retrieved"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<OrganizerProfileResponse>>> listProfiles(
            @RequestParam(required = false) VerificationStatus status) {
        List<OrganizerProfileResponse> profiles = organizerService.listProfiles(status);
        return ResponseEntity.ok(ApiResponse.success(profiles, "Organizer profiles retrieved"));
    }

    @PatchMapping("/{id}/verify")
    public ResponseEntity<ApiResponse<OrganizerProfileResponse>> verifyProfile(
            @PathVariable Long id,
            @RequestParam boolean verified,
            HttpServletRequest httpRequest) {
        requireAdminRole(httpRequest);
        OrganizerProfileResponse response = organizerService.verifyProfile(id, verified);
        return ResponseEntity.ok(ApiResponse.success(response, "Organizer verification updated"));
    }

    private void requireOrganizerRole(HttpServletRequest request) {
        String role = request.getHeader("X-User-Role");
        if (!"ROLE_ORGANIZER".equals(role)) {
            throw new ForbiddenException("Organizer role required");
        }
    }

    private void requireAdminRole(HttpServletRequest request) {
        String role = request.getHeader("X-User-Role");
        if (!"ROLE_ADMIN".equals(role)) {
            throw new ForbiddenException("Admin role required");
        }
    }

    private Long extractUserId(HttpServletRequest request) {
        String id = request.getHeader("X-User-Id");
        if (id == null || id.isBlank()) {
            throw new ProfileNotFoundException("X-User-Id header is missing");
        }
        return Long.parseLong(id);
    }
}
