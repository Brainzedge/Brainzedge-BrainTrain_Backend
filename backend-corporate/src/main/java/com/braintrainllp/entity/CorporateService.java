package com.braintrainllp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "services")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class CorporateService {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String title;
    @Column(unique = true, nullable = false) private String slug;
    @Column(columnDefinition = "TEXT") private String description;
    private String icon;
    private Integer orderIndex = 0;
    private boolean active = true;

    @Column(updatable = false) private LocalDateTime createdAt;

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
}
