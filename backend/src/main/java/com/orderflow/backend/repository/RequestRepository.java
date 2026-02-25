package com.orderflow.backend.repository;

import com.orderflow.backend.entity.Request;
import com.orderflow.backend.entity.RequestStatus;
import com.orderflow.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RequestRepository extends JpaRepository<Request, Long> {
    List<Request> findByEmployee(User employee);

    List<Request> findByDepartment(User department);

    List<Request> findByDepartmentAndStatus(User department, RequestStatus status);

    long countByEmployeeAndDescription(User employee, String description);
}
