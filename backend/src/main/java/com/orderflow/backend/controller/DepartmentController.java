package com.orderflow.backend.controller;

import com.orderflow.backend.entity.Request;
import com.orderflow.backend.entity.RequestStatus;
import com.orderflow.backend.entity.Service;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.UserRepository;
import com.orderflow.backend.service.RequestService;
import com.orderflow.backend.service.ServiceEntityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import com.orderflow.backend.dto.MessageResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/department")
@PreAuthorize("hasRole('DEPARTMENT')")
public class DepartmentController {

    @Autowired
    private ServiceEntityService serviceEntityService;

    @Autowired
    private RequestService requestService;

    @Autowired
    private UserRepository userRepository;

    private User getAuthenticatedUser() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
    }

    @PostMapping("/services")
    public ResponseEntity<?> createService(@RequestBody Service service) {
        try {
            Service createdService = serviceEntityService.createService(service, getAuthenticatedUser());
            return ResponseEntity.ok(createdService);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping("/services")
    public List<Service> getMyServices() {
        return serviceEntityService.getServicesByDepartment(getAuthenticatedUser());
    }

    @GetMapping("/requests")
    public List<Request> getDepartmentRequests() {
        return requestService.getRequestsByDepartment(getAuthenticatedUser());
    }

    @PutMapping("/requests/{id}/status")
    public ResponseEntity<?> updateRequestStatus(
            @PathVariable("id") Long id,
            @RequestParam("status") RequestStatus status,
            @RequestParam(name = "resolution", required = false) String resolution) {
        try {
            Request updatedRequest = requestService.updateRequestStatus(id, status, getAuthenticatedUser(), resolution);
            return ResponseEntity.ok(updatedRequest);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }
}
