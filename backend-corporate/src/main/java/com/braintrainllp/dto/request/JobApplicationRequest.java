package com.braintrainllp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobApplicationRequest {
    @NotBlank public String fullName;
    @Email @NotBlank public String email;
    public String phone, resumeUrl, coverLetter, linkedinUrl;
}
