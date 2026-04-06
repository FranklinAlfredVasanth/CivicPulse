package com.civicpulse.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "otp_tokens")
public class OtpToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String otp;

    @Column(nullable = false)
    private LocalDateTime expiresAt;

    private boolean used = false;

    @Column(nullable = false)
    private String type;

    public OtpToken() {}

    @PrePersist
    protected void onCreate() {
        if (expiresAt == null) {
            expiresAt = LocalDateTime.now().plusMinutes(5);
        }
    }

    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiresAt);
    }

    public static OtpTokenBuilder builder() { return new OtpTokenBuilder(); }

    public Long getId() { return id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }
    public LocalDateTime getExpiresAt() { return expiresAt; }
    public void setExpiresAt(LocalDateTime expiresAt) { this.expiresAt = expiresAt; }
    public boolean isUsed() { return used; }
    public void setUsed(boolean used) { this.used = used; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public static class OtpTokenBuilder {
        private String email, otp, type;
        private LocalDateTime expiresAt;
        private boolean used = false;

        public OtpTokenBuilder email(String v) { this.email = v; return this; }
        public OtpTokenBuilder otp(String v) { this.otp = v; return this; }
        public OtpTokenBuilder type(String v) { this.type = v; return this; }
        public OtpTokenBuilder expiresAt(LocalDateTime v) { this.expiresAt = v; return this; }
        public OtpTokenBuilder used(boolean v) { this.used = v; return this; }
        public OtpToken build() {
            OtpToken t = new OtpToken();
            t.email = email; t.otp = otp; t.type = type;
            t.expiresAt = expiresAt; t.used = used;
            return t;
        }
    }
}