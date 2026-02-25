package com.orderflow.backend.controller;

import com.orderflow.backend.dto.PublicStatsResponse;
import com.orderflow.backend.repository.RequestRepository;
import com.orderflow.backend.repository.ServiceRepository;
import com.orderflow.backend.repository.UserRepository;
import com.orderflow.backend.entity.Role;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import com.orderflow.backend.dto.MessageResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    @Autowired
    UserRepository userRepository;

    @Autowired
    ServiceRepository serviceRepository;

    @Autowired
    RequestRepository requestRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getPublicStats() {
        try {
            long totalUsers = userRepository.count();
            // Simple count for now, assuming small dataset
            long totalDepartments = userRepository.findAll().stream()
                    .filter(u -> u.getRole() == Role.DEPARTMENT)
                    .count();
            long totalServices = serviceRepository.count();
            long totalRequests = requestRepository.count();

            System.out.println("Public Stats Requested: Users=" + totalUsers + ", Depts=" + totalDepartments);

            return ResponseEntity
                    .ok(new PublicStatsResponse(totalUsers, totalDepartments, totalServices, totalRequests));
        } catch (Exception e) {
            System.err.println("Error fetching public stats: " + e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(new MessageResponse("Protocol breach: Unable to fetch system metrics"));
        }
    }
}
