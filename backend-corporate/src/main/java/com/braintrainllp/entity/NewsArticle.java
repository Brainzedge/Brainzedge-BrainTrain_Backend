package com.braintrainllp.entity;

import com.braintrainllp.enums.NewsStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "news_articles")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class NewsArticle {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String title;
    @Column(unique = true, nullable = false) private String slug;
    @Column(columnDefinition = "TEXT") private String summary;
    @Column(columnDefinition = "TEXT", nullable = false) private String content;
    private String coverImage;
    private String category;

    @Enumerated(EnumType.STRING)
    private NewsStatus status = NewsStatus.DRAFT;

    private LocalDateTime publishedAt;

    @Column(updatable = false) private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist protected void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
