package com.civicpulse.service;

import com.civicpulse.model.Grievance;
import com.civicpulse.model.Officer;
import com.civicpulse.repository.OfficerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AssignmentService {

    private final OfficerRepository officerRepository;

    public Officer assignOfficer(Grievance grievance) {

        // Step 1: Get officers by department
        List<Officer> officers = officerRepository
                .findByDepartment(grievance.getDepartment());

        if (officers.isEmpty()) {
            throw new RuntimeException("No officers available");
        }

        // Step 2: Sort by least workload
        officers.sort(Comparator.comparingInt(Officer::getCurrentLoad));

        Officer selected = officers.get(0);

        // Step 3: Increase workload
        selected.setCurrentLoad(selected.getCurrentLoad() + 1);
        officerRepository.save(selected);

        return selected;
    }
}