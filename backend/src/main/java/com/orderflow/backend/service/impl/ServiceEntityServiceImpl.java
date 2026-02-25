package com.orderflow.backend.service.impl;

import com.orderflow.backend.entity.Service;
import com.orderflow.backend.entity.User;
import com.orderflow.backend.repository.ServiceRepository;
import com.orderflow.backend.service.ServiceEntityService;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.Optional;

@org.springframework.stereotype.Service
public class ServiceEntityServiceImpl implements ServiceEntityService {

    @Autowired
    private ServiceRepository serviceRepository;

    @Override
    public Service createService(Service service, User department) {
        service.setDepartment(department);
        return serviceRepository.save(service);
    }

    @Override
    public List<Service> getAllActiveServices() {
        return serviceRepository.findByActiveTrue();
    }

    @Override
    public List<Service> getServicesByDepartment(User department) {
        return serviceRepository.findByDepartment(department);
    }

    @Override
    public Optional<Service> getServiceById(Long id) {
        return serviceRepository.findById(id);
    }
}
