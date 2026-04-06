package com.civicpulse.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class OfficerResponse {
    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String phone;
    private String employeeId;
    private Long departmentId;
    private String departmentName;
    private List<Integer> assignedZones;
    private int activeLoad;
    private String status;
    private String createdAt;
}