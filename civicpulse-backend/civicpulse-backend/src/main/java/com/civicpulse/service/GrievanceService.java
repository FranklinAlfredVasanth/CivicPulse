package com.civicpulse.service;

import com.civicpulse.model.Grievance;
import com.civicpulse.repository.GrievanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GrievanceService {

    private final GrievanceRepository grievanceRepository;
    private final AssignmentService assignmentService;

    public Grievance createGrievance(Grievance grievance) {
        // Sets status to the PENDING enum from your model
        grievance.setStatus(Grievance.GrievanceStatus.PENDING);

        // This matches 'private Officer assignedOfficer' in your Grievance model
        grievance.setAssignedOfficer(assignmentService.assignOfficer(grievance));

        return grievanceRepository.save(grievance);
    }

    public List<Grievance> getAll() {
        return grievanceRepository.findAll();
    }

    public Grievance updateStatus(Long id, String status) {
        Grievance g = grievanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Grievance not found"));

        // Safely convert string to your model's enum
        try {
            g.setStatus(Grievance.GrievanceStatus.valueOf(status.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid status provided: " + status);
        }
    
        return grievanceRepository.save(g);
    }
}
