package com.civicpulse.service;

import com.civicpulse.model.OtpToken;
import com.civicpulse.repository.OtpRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class OtpService {

    private final OtpRepository otpRepository;

    public String generateOtp(String email) {
        String otp = String.valueOf(new Random().nextInt(900000) + 100000);

        // This matches your manual OtpToken.OtpTokenBuilder exactly
        OtpToken token = OtpToken.builder()
                .email(email)
                .otp(otp)
                .type("REGISTER")
                .expiresAt(LocalDateTime.now().plusMinutes(5))
                .build();

        otpRepository.save(token);
        return otp;
    }

    public boolean validateOtp(String email, String otp) {
        OtpToken token = otpRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("OTP not found"));

        // Use the getOtp() and isExpired() methods from your manual OtpToken class
        return token.getOtp().equals(otp) && !token.isExpired();
    }
}
