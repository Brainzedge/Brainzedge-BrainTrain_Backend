package com.braintrainllp.dto.response;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ServiceResponse {
    private String id, title, slug, description, icon;
    private int orderIndex;
}
