package com.civicpulse.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.util.List;

@Data
public class OfficerRequest {

    @NotBlank private String firstName;
    @NotBlank private String lastName;

    @NotBlank @Email
    private String email;

    private String phone;

    @NotBlank
    private String employeeId;

    @NotNull
    private Long departmentId;

    @NotNull
    private List<Integer> assignedZones;
}