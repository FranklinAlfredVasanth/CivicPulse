package com.civicpulse.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class AssignmentResponse {
    private Long officerId;
    private String name;
    private String avatar;
    private String departmentName;
    private List<Integer> assignedZones;
    private int activeLoad;
    private String matchType;
    private boolean recommended;
}