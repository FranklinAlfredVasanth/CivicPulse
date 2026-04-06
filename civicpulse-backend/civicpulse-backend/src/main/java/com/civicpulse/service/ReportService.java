package com.civicpulse.service;

import com.civicpulse.model.Grievance;
import com.civicpulse.repository.GrievanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.stream.Collectors;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final GrievanceRepository grievanceRepository;

    public long totalGrievances() {
        return grievanceRepository.count();
    }

    public long resolvedGrievances() {
        // Correctly references the RESOLVED enum constant
        return grievanceRepository.countByStatus(Grievance.GrievanceStatus.RESOLVED);
    }

    public long pendingGrievances() {
        // Changed from OPEN to PENDING to match your latest requirement
        return grievanceRepository.countByStatus(Grievance.GrievanceStatus.PENDING);
    }

    public Map<String, Long> departmentStats() {
        // Fetches data grouped by department from the repository
        List<Object[]> results = grievanceRepository.countByDepartmentGrouped();
        
        // Maps the Object array (Index 0 = Name, Index 1 = Count) into a Map
        return results.stream()
            .collect(Collectors.toMap(
                result -> (String) result[0],  
                result -> (Long) result[1]     
            ));
    }
}
