package com.orderflow.backend.service;

import com.orderflow.backend.entity.Request;
import com.orderflow.backend.entity.RequestStatus;
import com.orderflow.backend.entity.User;

import java.util.List;

public interface RequestService {
    Request createRequest(Request request, User employee, Long serviceId);

    List<Request> getRequestsByEmployee(User employee);

    List<Request> getRequestsByDepartment(User department);

    Request updateRequestStatus(Long requestId, RequestStatus status, User department, String resolution);

    List<Request> getAllRequests();
}
