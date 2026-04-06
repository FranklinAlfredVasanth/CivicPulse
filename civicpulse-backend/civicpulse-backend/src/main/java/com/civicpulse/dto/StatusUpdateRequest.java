package com.civicpulse.dto;

import com.civicpulse.model.Grievance.GrievanceStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatusUpdateRequest {

    @NotNull
    private Long grievanceId;

    @NotNull
    private GrievanceStatus status;

    private String resolutionNote;
}