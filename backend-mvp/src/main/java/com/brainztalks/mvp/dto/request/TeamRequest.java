package com.brainztalks.mvp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
import java.util.Set;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class TeamRequest {
    @NotBlank public String name;
    public String description, leadId;
    public Set<String> memberIds;
}
