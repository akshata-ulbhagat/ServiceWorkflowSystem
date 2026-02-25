package com.orderflow.backend.service;

import com.orderflow.backend.entity.Service;
import com.orderflow.backend.entity.User;

import java.util.List;
import java.util.Optional;

public interface ServiceEntityService {
    Service createService(Service service, User department);

    List<Service> getAllActiveServices();

    List<Service> getServicesByDepartment(User department);

    Optional<Service> getServiceById(Long id);
}
