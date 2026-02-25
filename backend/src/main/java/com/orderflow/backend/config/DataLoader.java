package com.orderflow.backend.config;

import com.orderflow.backend.entity.Role;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataLoader.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Seed default admin account if none exists
        if (userRepository.findByEmail("admin@orderflow.com").isEmpty()) {
            User admin = new User();
            admin.setName("Administrator");
            admin.setEmail("admin@orderflow.com");
            admin.setMobile("9999999999");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setRole(Role.ADMIN);
            admin.setActive(true);
            userRepository.save(admin);
            logger.info("==============================================");
            logger.info("  Default admin account created:");
            logger.info("  Email:    admin@orderflow.com");
            logger.info("  Password: Admin@123");
            logger.info("==============================================");
        } else {
            logger.info("Admin account already exists. Skipping seed.");
        }
    }
}
