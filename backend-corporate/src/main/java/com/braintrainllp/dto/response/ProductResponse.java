package com.braintrainllp.dto.response;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ProductResponse {
    private String id, name, slug, tagline, description, logoUrl, websiteUrl, category;
    private boolean featured;
    private int orderIndex;
}
