package com.braintrainllp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String name;
    @Column(unique = true, nullable = false) private String slug;
    private String tagline;
    @Column(columnDefinition = "TEXT") private String description;
    private String logoUrl;
    private String websiteUrl;
    private String category;
    private Integer orderIndex = 0;
    private boolean featured = false;
    private boolean active = true;

    @Column(updatable = false) private LocalDateTime createdAt;

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
}
