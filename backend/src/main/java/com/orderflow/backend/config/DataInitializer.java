package com.orderflow.backend.config;

import com.orderflow.backend.entity.Role;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if admin exists
        if (!userRepository.existsByEmail("admin@orderflow.com")) {
            User admin = new User();
            admin.setName("System Admin");
            admin.setEmail("admin@orderflow.com");
            admin.setMobile("0000000000");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            admin.setActive(true);

            userRepository.save(admin);
            System.out.println("Admin user created: admin@orderflow.com / admin123");
        }
    }
}
