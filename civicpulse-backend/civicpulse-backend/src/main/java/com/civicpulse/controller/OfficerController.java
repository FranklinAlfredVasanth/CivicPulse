package com.civicpulse.controller;

import com.civicpulse.model.Grievance;
import com.civicpulse.repository.GrievanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/officer")
@RequiredArgsConstructor
@CrossOrigin
public class OfficerController {

    private final GrievanceRepository grievanceRepository;

    @GetMapping("/{officerId}/grievances")
    public List<Grievance> getAssigned(@PathVariable Long officerId) {
        // Note the changed method name
        return grievanceRepository.findByAssignedOfficerId(officerId);
}
}