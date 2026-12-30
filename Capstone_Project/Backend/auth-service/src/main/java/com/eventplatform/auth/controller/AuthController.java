package com.eventplatform.auth.controller;

import com.eventplatform.auth.dto.*;
import com.eventplatform.auth.exception.ForbiddenException;
import com.eventplatform.auth.exception.UserNotFoundException;
import com.eventplatform.auth.model.User;
import com.eventplatform.auth.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = userService.register(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "User registered successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = userService.login(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Login successful"));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserSummaryDto>> me(HttpServletRequest request) {
        Long userId = extractUserId(request);
        UserSummaryDto dto = userService.getCurrentUser(userId);
        return ResponseEntity.ok(ApiResponse.success(dto, "Current user retrieved"));
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<ApiResponse<UserSummaryDto>> getUserById(@PathVariable Long id) {
        UserSummaryDto dto = userService.getUserById(id);
        return ResponseEntity.ok(ApiResponse.success(dto, "User retrieved"));
    }

    @GetMapping("/admin/users")
    public ResponseEntity<ApiResponse<List<UserSummaryDto>>> getAllUsers(HttpServletRequest request, @RequestParam(required = false) Role role) {
        requireAdmin(request);
        List<UserSummaryDto> users = userService.getAllUsers(role);
        return ResponseEntity.ok(ApiResponse.success(users, "Users retrieved"));
    }

    @PatchMapping("/admin/users/{id}/status")
    public ResponseEntity<ApiResponse<UserSummaryDto>> toggleStatus(@PathVariable Long id, HttpServletRequest request) {
        requireAdmin(request);
        UserSummaryDto dto = userService.toggleUserStatus(id);
        return ResponseEntity.ok(ApiResponse.success(dto, "User status updated"));
    }

    private void requireAdmin(HttpServletRequest request) {
        String role = request.getHeader("X-User-Role");
        if (!"ROLE_ADMIN".equals(role)) {
            throw new ForbiddenException("Admin role required");
        }
    }

    private Long extractUserId(HttpServletRequest request) {
        String id = request.getHeader("X-User-Id");
        if (id == null || id.isBlank()) {
            throw new UserNotFoundException("X-User-Id header is missing");
        }
        return Long.parseLong(id);
    }

    private UserSummaryDto toSummaryDto(User user) {
        return UserSummaryDto.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .active(user.isActive())
                .build();
    }
}