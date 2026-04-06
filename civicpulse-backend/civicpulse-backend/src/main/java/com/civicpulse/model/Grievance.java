package com.civicpulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "grievances")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Grievance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String grievanceNumber;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    private Priority priority = Priority.LOW;

    @Enumerated(EnumType.STRING)
    private GrievanceStatus status = GrievanceStatus.PENDING;

    @Column(columnDefinition = "TEXT")
    private String location;

    private Integer zone;
    private Double latitude;
    private Double longitude;
    private String photoUrl;
    private boolean geoTagVerified = false;

    @ManyToOne
    private Officer officer;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;  

    @ManyToOne
    @JoinColumn(name = "citizen_id", nullable = false)
    private User citizen;
    
    @ManyToOne
    @JoinColumn(name = "assigned_officer_id")
    private Officer assignedOfficer;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    private LocalDateTime slaDeadline;
    private LocalDateTime submittedAt;
    private LocalDateTime updatedAt;
    private LocalDateTime resolvedAt;

    @Column(columnDefinition = "TEXT")
    private String resolutionNote;

    private String assignmentReason;

    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
        updatedAt   = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum Priority   { LOW, MEDIUM, HIGH, CRITICAL }
    public enum GrievanceStatus {
        OPEN,PENDING, ASSIGNED, IN_PROGRESS, RESOLVED, CLOSED, REOPENED
    }
    
}