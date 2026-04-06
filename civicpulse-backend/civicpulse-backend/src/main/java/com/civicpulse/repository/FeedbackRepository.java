package com.civicpulse.repository;

import com.civicpulse.model.Feedback;
import com.civicpulse.model.Grievance;
import com.civicpulse.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    Optional<Feedback> findByGrievance(Grievance grievance);
    List<Feedback> findByCitizen(User citizen);
    boolean existsByGrievance(Grievance grievance);

    @Query("SELECT AVG(f.rating) FROM Feedback f")
    Double findAverageRating();

    @Query("SELECT AVG(f.rating) FROM Feedback f WHERE f.grievance.assignedOfficer.id = :officerId")
    Double findAverageRatingByOfficer(Long officerId);
}