package com.brainztalks.mvp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class RegisterRequest {
    @NotBlank public String fullName;
    @Email @NotBlank public String email;
    @NotBlank @Size(min=8) public String password;
    public String phone, bio, githubUrl, linkedinUrl;
}
