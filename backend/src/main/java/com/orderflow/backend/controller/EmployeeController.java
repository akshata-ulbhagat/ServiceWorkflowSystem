package com.orderflow.backend.controller;

import com.orderflow.backend.entity.Request;
import com.orderflow.backend.entity.Service;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import com.orderflow.backend.service.RequestService;
import com.orderflow.backend.service.ServiceEntityService;
import com.orderflow.backend.dto.MessageResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employee")
public class EmployeeController {
    private static final Logger logger = LoggerFactory.getLogger(EmployeeController.class);

    @Autowired
    private ServiceEntityService serviceEntityService;

    @Autowired
    private RequestService requestService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/services")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public List<Service> getAllActiveServices() {
        return serviceEntityService.getAllActiveServices();
    }

    @PostMapping("/requests")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<?> createRequest(@RequestParam("serviceId") Long serviceId, @RequestBody Request request) {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User employee = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();

        try {
            Request createdRequest = requestService.createRequest(request, employee, serviceId);
            return ResponseEntity.ok(createdRequest);
        } catch (RuntimeException e) {
            logger.error("Error creating request: {}", e.getMessage(), e);
            if (e.getMessage().contains("User is blocked")) {
                return ResponseEntity.status(403).body(new MessageResponse(e.getMessage()));
            }
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping("/requests")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public List<Request> getMyRequests() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User employee = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();

        return requestService.getRequestsByEmployee(employee);
    }
}
