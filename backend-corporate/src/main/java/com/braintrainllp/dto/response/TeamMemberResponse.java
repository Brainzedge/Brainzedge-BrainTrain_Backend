package com.braintrainllp.dto.response;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class TeamMemberResponse {
    private String id, name, designation, bio, photoUrl, linkedinUrl, email;
    private boolean isFounder;
    private int orderIndex;
}
