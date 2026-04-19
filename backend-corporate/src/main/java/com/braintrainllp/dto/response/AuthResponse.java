package com.braintrainllp.dto.response;
import com.braintrainllp.enums.UserRole;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AuthResponse {
    private String token, id, email, fullName;
    private UserRole role;
}
