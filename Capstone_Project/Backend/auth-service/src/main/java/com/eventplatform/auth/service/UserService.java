package com.eventplatform.auth.service;

import com.eventplatform.auth.dto.*;
import com.eventplatform.auth.exception.*;
import com.eventplatform.auth.model.Role;
import com.eventplatform.auth.model.User;
import com.eventplatform.auth.repository.UserRepository;
import com.eventplatform.auth.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {
        if (request.getRole() == Role.ROLE_ADMIN) {
            throw new ForbiddenException("Self-registration with ROLE_ADMIN is not allowed");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateEmailException("Email already registered: " + request.getEmail());
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(request.getRole() == null ? Role.ROLE_STUDENT : request.getRole())
                .active(true)
                .build();

        User saved = userRepository.save(user);
        String token = jwtService.generateToken(saved);

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .user(toSummaryDto(saved))
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        if (!user.isActive()) {
            throw new AccountDeactivatedException("Account is deactivated. Please contact support.");
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        String token = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .user(toSummaryDto(user))
                .build();
    }

    public UserSummaryDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
        return toSummaryDto(user);
    }

    public UserSummaryDto getCurrentUser(Long userId) {
        return getUserById(userId);
    }

    public List<UserSummaryDto> getAllUsers(Role role) {
        List<User> users;
        if (role != null) {
            users = userRepository.findAll().stream()
                    .filter(u -> u.getRole() == role)
                    .toList();
        } else {
            users = userRepository.findAll();
        }
        return users.stream().map(this::toSummaryDto).toList();
    }

    public UserSummaryDto toggleUserStatus(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
        user.setActive(!user.isActive());
        User saved = userRepository.save(user);
        return toSummaryDto(saved);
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
