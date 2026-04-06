package com.civicpulse.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AssignRequest {

    @NotNull
    private Long grievanceId;

    @NotNull
    private Long officerId;

    private String assignmentReason;
}