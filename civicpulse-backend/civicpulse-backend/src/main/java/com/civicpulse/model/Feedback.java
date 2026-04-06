package com.civicpulse.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedbacks")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "grievance_id", nullable = false)
    private Grievance grievance;

    @ManyToOne
    @JoinColumn(name = "citizen_id", nullable = false)
    private User citizen;

    @Column(nullable = false)
    private int rating;

    @Column(columnDefinition = "TEXT")
    private String comment;

    private boolean reopened = false;
    private LocalDateTime submittedAt;

    public Feedback() {}

    @PrePersist
    protected void onCreate() { submittedAt = LocalDateTime.now(); }

    public static FeedbackBuilder builder() { return new FeedbackBuilder(); }

    public Long getId() { return id; }
    public Grievance getGrievance() { return grievance; }
    public void setGrievance(Grievance grievance) { this.grievance = grievance; }
    public User getCitizen() { return citizen; }
    public void setCitizen(User citizen) { this.citizen = citizen; }
    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    public boolean isReopened() { return reopened; }
    public void setReopened(boolean reopened) { this.reopened = reopened; }
    public LocalDateTime getSubmittedAt() { return submittedAt; }

    public static class FeedbackBuilder {
        private Grievance grievance; private User citizen;
        private int rating; private String comment; private boolean reopened;

        public FeedbackBuilder grievance(Grievance v) { this.grievance = v; return this; }
        public FeedbackBuilder citizen(User v) { this.citizen = v; return this; }
        public FeedbackBuilder rating(int v) { this.rating = v; return this; }
        public FeedbackBuilder comment(String v) { this.comment = v; return this; }
        public FeedbackBuilder reopened(boolean v) { this.reopened = v; return this; }
        public Feedback build() {
            Feedback f = new Feedback();
            f.grievance = grievance; f.citizen = citizen;
            f.rating = rating; f.comment = comment; f.reopened = reopened;
            return f;
        }
    }
}