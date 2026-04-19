package com.braintrainllp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeamMemberRequest {
    @NotBlank public String name;
    @NotBlank public String designation;
    public String bio, photoUrl, linkedinUrl, email;
    public int orderIndex;
    public boolean isFounder;
}
