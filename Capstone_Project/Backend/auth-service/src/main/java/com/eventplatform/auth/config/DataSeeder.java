package com.eventplatform.auth.config;

import com.eventplatform.auth.model.Role;
import com.eventplatform.auth.model.User;
import com.eventplatform.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        String adminEmail = "admin@eventplatform.com";
        if (!userRepository.existsByEmail(adminEmail)) {
            User admin = User.builder()
                    .fullName("Platform Admin")
                    .email(adminEmail)
                    .password(passwordEncoder.encode("Admin@123"))
                    .phone("1234567890")
                    .role(Role.ROLE_ADMIN)
                    .active(true)
                    .build();
            userRepository.save(admin);
            System.out.println("Default admin seeded successfully: " + adminEmail);
        }
    }
}
