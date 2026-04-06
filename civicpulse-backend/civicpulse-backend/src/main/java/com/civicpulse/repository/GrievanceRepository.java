package com.civicpulse.repository;

import com.civicpulse.model.Grievance;
import com.civicpulse.model.Grievance.GrievanceStatus;
import com.civicpulse.model.Officer;
import com.civicpulse.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface GrievanceRepository extends JpaRepository<Grievance, Long> {

    Optional<Grievance> findByGrievanceNumber(String grievanceNumber);

    List<Grievance> findByCitizenOrderBySubmittedAtDesc(User citizen);

    List<Grievance> findByAssignedOfficerOrderBySubmittedAtDesc(Officer officer);

    List<Grievance> findAllByOrderBySubmittedAtDesc();
    List<Grievance> findByAssignedOfficerId(Long officerId);
    List<Grievance> findByStatus(GrievanceStatus status);
    
    List<Grievance> findByAssignedOfficerAndStatus(Officer officer, GrievanceStatus status);

    @Query("SELECT COUNT(g) FROM Grievance g WHERE g.assignedOfficer = :officer AND g.status NOT IN ('RESOLVED', 'CLOSED')")
    int countActiveByOfficer(@Param("officer") Officer officer);

    @Query("SELECT COUNT(g) FROM Grievance g WHERE g.status = :status")
    long countByStatus(@Param("status") GrievanceStatus status);

    @Query("SELECT g FROM Grievance g WHERE g.department.id = :deptId ORDER BY g.submittedAt DESC")
    List<Grievance> findByDepartmentId(@Param("deptId") Long deptId);

    @Query("SELECT g.zone, COUNT(g) FROM Grievance g GROUP BY g.zone ORDER BY COUNT(g) DESC")
    List<Object[]> countByZone();

    @Query("SELECT g.category, COUNT(g) FROM Grievance g GROUP BY g.category ORDER BY COUNT(g) DESC")
    List<Object[]> countByCategory();

    @Query("SELECT g.department.name, COUNT(g) FROM Grievance g GROUP BY g.department.name")
    List<Object[]> countByDepartmentGrouped();

    @Query("SELECT g.department.name, COUNT(g) FROM Grievance g GROUP BY g.department.name")
    List<Object[]> countByDepartment();

}