package com.civicpulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "officers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Officer {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    @Column(nullable = false, unique = true)
    private String employeeId;

    @Column(nullable = false)
    private String assignedZones;

    @Builder.Default
    @Column(nullable = false)
    private int currentLoad = 0; 

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private OfficerStatus status = OfficerStatus.ACTIVE;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public enum OfficerStatus {
        ACTIVE, INACTIVE, ON_LEAVE
    }
}