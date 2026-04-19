package com.brainztalks.mvp.dto.response;
import com.brainztalks.mvp.enums.UserRole;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AuthResponse {
    private String token, id, email, fullName;
    private UserRole role;
}
