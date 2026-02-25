package com.orderflow.backend.controller;

import com.orderflow.backend.entity.User;
import com.orderflow.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import com.orderflow.backend.dto.MessageResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private com.orderflow.backend.repository.RequestRepository requestRepository;

    @Autowired
    private com.orderflow.backend.repository.ServiceRepository serviceRepository;

    @Autowired
    private com.orderflow.backend.repository.UserRepository userRepository;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @PutMapping("/users/{id}/block")
    public ResponseEntity<?> blockUser(@PathVariable("id") Long id) {
        try {
            return ResponseEntity.ok(userService.blockUser(id));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @PutMapping("/users/{id}/unblock")
    public ResponseEntity<?> unblockUser(@PathVariable("id") Long id) {
        try {
            return ResponseEntity.ok(userService.unblockUser(id));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @PostMapping("/reset-data")
    public ResponseEntity<?> resetData() {
        try {
            requestRepository.deleteAll();
            serviceRepository.deleteAll();
            userRepository.deleteAll();
            return ResponseEntity.ok(new MessageResponse("All data cleared successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.internalServerError()
                    .body(new MessageResponse("Error clearing data: " + e.getMessage()));
        }
    }
}
