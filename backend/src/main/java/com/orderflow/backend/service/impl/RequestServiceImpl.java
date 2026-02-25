package com.orderflow.backend.service.impl;

import com.orderflow.backend.entity.Request;
import com.orderflow.backend.entity.RequestStatus;
import com.orderflow.backend.entity.Service;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.RequestRepository;
import com.orderflow.backend.repository.ServiceRepository;
import com.orderflow.backend.service.RequestService;
import org.springframework.beans.factory.annotation.Autowired;

import com.orderflow.backend.repository.UserRepository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@org.springframework.stereotype.Service
@Transactional
public class RequestServiceImpl implements RequestService {

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private com.orderflow.backend.repository.NotificationRepository notificationRepository;

    @Override
    public Request createRequest(Request request, User employee, Long serviceId) {
        if (employee.getBlockedUntil() != null && employee.getBlockedUntil().isAfter(LocalDateTime.now())) {
            throw new RuntimeException("User is blocked until " + employee.getBlockedUntil());
        }

        Service service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found"));

        request.setEmployee(employee);
        request.setService(service);
        request.setDepartment(service.getDepartment()); // Auto-assign department
        request.setStatus(RequestStatus.CREATED);
        if (request.getPriority() == null) {
            request.setPriority(com.orderflow.backend.entity.Priority.LOW);
        }

        Request savedRequest = requestRepository.save(request);

        // Notify Department
        com.orderflow.backend.entity.Notification notification = new com.orderflow.backend.entity.Notification(
                service.getDepartment(),
                "New Service Request",
                "A new request for '" + service.getName() + "' has been submitted by " + employee.getName() + ".");
        notificationRepository.save(notification);

        long count = requestRepository.countByEmployeeAndDescription(employee, request.getDescription());
        if (count >= 10) {
            employee.setBlockedUntil(LocalDateTime.now().plusDays(1));
            userRepository.save(employee);
        }

        return savedRequest;
    }

    @Override
    public List<Request> getRequestsByEmployee(User employee) {
        return requestRepository.findByEmployee(employee);
    }

    @Override
    public List<Request> getRequestsByDepartment(User department) {
        return requestRepository.findByDepartment(department);
    }

    @Override
    public Request updateRequestStatus(Long requestId, RequestStatus status, User department, String resolution) {
        Request request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (!request.getDepartment().getId().equals(department.getId())) {
            throw new RuntimeException("Unauthorized: Department mismatch");
        }

        request.setStatus(status);
        if (resolution != null) {
            request.setResolution(resolution);
        }
        Request savedRequest = requestRepository.save(request);

        // Notify Employee
        String title = "Request Update: " + status;
        String message = "Your request for '" + request.getService().getName() + "' state has been changed to " + status
                + ".";
        if (resolution != null && !resolution.isEmpty()) {
            message += " Note: " + resolution;
        }

        com.orderflow.backend.entity.Notification notification = new com.orderflow.backend.entity.Notification(
                request.getEmployee(),
                title,
                message);
        notificationRepository.save(notification);

        return savedRequest;
    }

    @Override
    public List<Request> getAllRequests() {
        return requestRepository.findAll();
    }
}
