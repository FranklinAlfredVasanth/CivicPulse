package com.civicpulse.dto;

import com.civicpulse.model.Grievance.GrievanceStatus;
import com.civicpulse.model.Grievance.Priority;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class GrievanceResponse {
    private Long id;
    private String grievanceNumber;
    private String title;
    private String description;
    private String category;
    private Priority priority;
    private GrievanceStatus status;
    private String location;
    private Integer zone;
    private Double latitude;
    private Double longitude;
    private String photoUrl;
    private boolean geoTagVerified;
    private Long citizenId;
    private String citizenName;
    private Long assignedOfficerId;
    private String assignedOfficerName;
    private Long departmentId;
    private String departmentName;
    private LocalDateTime slaDeadline;
    private LocalDateTime submittedAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;
    private String resolutionNote;
}