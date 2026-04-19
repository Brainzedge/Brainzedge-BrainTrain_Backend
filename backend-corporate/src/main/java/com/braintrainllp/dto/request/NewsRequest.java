package com.braintrainllp.dto.request;
import com.braintrainllp.enums.NewsStatus;
import jakarta.validation.constraints.*;
import lombok.*;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NewsRequest {
    @NotBlank public String title;
    public String summary, coverImage;
    @NotBlank public String content;
    public String category;
    public NewsStatus status;
}
