package com.civicpulse.dto;

import com.civicpulse.model.Grievance.Priority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class GrievanceRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Category is required")
    private Long categoryId;

    private Priority priority = Priority.LOW;

    @NotBlank(message = "Location is required")
    private String location;

    private Integer zone;
    private Double latitude;
    private Double longitude;
    private boolean geoTagVerified = false;
}