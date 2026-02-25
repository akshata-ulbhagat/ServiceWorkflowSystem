package com.orderflow.backend.controller;

import com.orderflow.backend.dto.MessageResponse;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import com.orderflow.backend.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @GetMapping
    public ResponseEntity<?> getProfile(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(userRepository.findById(userDetails.getId()).get());
    }

    @PutMapping
    public ResponseEntity<?> updateProfile(Authentication authentication,
            @RequestBody com.orderflow.backend.dto.ProfileUpdateRequest profileUpdate) {
        try {
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            User user = userRepository.findById(userDetails.getId())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            if (profileUpdate.getName() != null && !profileUpdate.getName().trim().isEmpty())
                user.setName(profileUpdate.getName());

            if (profileUpdate.getMobile() != null)
                user.setMobile(profileUpdate.getMobile());

            // If password is provided, encode and update
            if (profileUpdate.getPassword() != null && !profileUpdate.getPassword().trim().isEmpty()) {
                if (profileUpdate.getPassword().length() < 6) {
                    return ResponseEntity.badRequest()
                            .body(new MessageResponse("Error: Password must be at least 6 characters!"));
                }
                user.setPassword(encoder.encode(profileUpdate.getPassword()));
            }

            userRepository.save(user);
            return ResponseEntity.ok(new MessageResponse("Profile updated successfully!"));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(new MessageResponse("Error: " + e.getMessage()));
        }
    }
}
