package com.civicpulse.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class FeedbackRequest {

    @NotNull
    private Long grievanceId;

    @NotNull
    @Min(1) @Max(5)
    private Integer rating;

    private String comment;
    private boolean reopen = false;
}