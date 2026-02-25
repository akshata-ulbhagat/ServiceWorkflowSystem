package com.orderflow.backend.controller;

import com.orderflow.backend.dto.JwtResponse;
import com.orderflow.backend.dto.LoginRequest;
import com.orderflow.backend.dto.MessageResponse;
import com.orderflow.backend.dto.ForgotPasswordRequest;
import com.orderflow.backend.dto.PasswordResetRequest;
import com.orderflow.backend.dto.SignupRequest;
import com.orderflow.backend.entity.Role;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import com.orderflow.backend.security.jwt.JwtUtils;
import com.orderflow.backend.security.services.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<String> roles = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .collect(Collectors.toList());

        return ResponseEntity.ok(new JwtResponse(jwt,
                userDetails.getId(),
                userDetails.getName(),
                userDetails.getEmail(),
                roles.get(0),
                userDetails.getDepartmentName()));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        User user = new User();
        user.setName(signUpRequest.getName());
        user.setDepartmentName(signUpRequest.getDepartmentName());
        user.setEmail(signUpRequest.getEmail());
        user.setMobile(signUpRequest.getMobile());
        user.setPassword(encoder.encode(signUpRequest.getPassword()));

        // Prevent registering as ADMIN via public API
        if (signUpRequest.getRole() == Role.ADMIN) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Cannot register as ADMIN"));
        }

        user.setRole(signUpRequest.getRole());

        userRepository.save(user);

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@Valid @RequestBody ForgotPasswordRequest forgotPasswordRequest) {
        logger.info("Forgot password request for email: {}", forgotPasswordRequest.getEmail());
        if (!userRepository.existsByEmail(forgotPasswordRequest.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(new MessageResponse("Error: Email not found!"));
        }

        // In a real application, you would generate a token and send an email here.
        // For this demo, we'll just return a success message.
        return ResponseEntity.ok(
                new MessageResponse("Password reset email sent (simulated). Please proceed to reset your password."));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody PasswordResetRequest resetRequest) {
        logger.info("Reset password request for email: {}", resetRequest.getEmail());
        User user = userRepository.findByEmail(resetRequest.getEmail())
                .orElseThrow(
                        () -> new RuntimeException("Error: User not found with email: " + resetRequest.getEmail()));

        user.setPassword(encoder.encode(resetRequest.getNewPassword()));
        userRepository.save(user);

        return ResponseEntity.ok(new MessageResponse("Password has been reset successfully!"));
    }
}
