package com.brainztalks.mvp.entity;

import com.brainztalks.mvp.enums.ModuleCategory;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name = "reusable_modules")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class ReusableModule {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String name;
    @Column(columnDefinition = "TEXT") private String description;

    @Enumerated(EnumType.STRING)
    private ModuleCategory category;

    private String version;
    private String githubUrl;
    private String documentationUrl;
    private Integer reuseCount = 0;
    private boolean published = false;

    @ElementCollection
    @CollectionTable(name = "module_tags",
        joinColumns = @JoinColumn(name = "module_id"))
    @Column(name = "tag")
    private List<String> tags = new ArrayList<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "source_project_id")
    private MvpProject sourceProject;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;

    @Column(updatable = false) private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist protected void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
