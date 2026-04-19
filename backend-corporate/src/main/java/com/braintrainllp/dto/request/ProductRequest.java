package com.braintrainllp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {
    @NotBlank public String name;
    public String tagline, description, logoUrl, websiteUrl, category;
    public int orderIndex;
    public boolean featured;
}
