package com.braintrainllp.dto.response;
import com.braintrainllp.enums.NewsStatus;
import lombok.*;
import java.time.LocalDateTime;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class NewsResponse {
    private String id, title, slug, summary, content, coverImage, category;
    private NewsStatus status;
    private LocalDateTime publishedAt, createdAt;
}
