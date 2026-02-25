package com.orderflow.backend.repository;

import com.orderflow.backend.entity.Service;
import com.orderflow.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServiceRepository extends JpaRepository<Service, Long> {
    List<Service> findByDepartment(User department);

    List<Service> findByActiveTrue();
}
