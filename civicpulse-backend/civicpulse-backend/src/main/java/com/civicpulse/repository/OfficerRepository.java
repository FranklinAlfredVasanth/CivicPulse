package com.civicpulse.repository;

import com.civicpulse.model.Department;
import com.civicpulse.model.Officer;
import com.civicpulse.model.Officer.OfficerStatus;
import com.civicpulse.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface OfficerRepository extends JpaRepository<Officer, Long> {
    Optional<Officer> findByUser(User user);
    Optional<Officer> findByUserId(Long userId);
    List<Officer> findByDepartment(Department department);
    List<Officer> findByDepartmentAndStatus(Department department, OfficerStatus status);
    List<Officer> findByStatus(OfficerStatus status);
    boolean existsByEmployeeId(String employeeId);
}