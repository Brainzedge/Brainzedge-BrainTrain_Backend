package com.brainztalks.mvp.entity;

import com.brainztalks.mvp.enums.MvpScenario;
import com.brainztalks.mvp.enums.MvpStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name = "mvp_projects")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class MvpProject {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String title;
    @Column(columnDefinition = "TEXT") private String description;

    @Enumerated(EnumType.STRING) private MvpScenario scenario;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MvpStatus status = MvpStatus.DRAFT;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "team_id")
    private Team team;

    private String githubUrl;
    private String deployedUrl;
    private String architectureDiagramUrl;
    private Integer progressPercent = 0;

    @ElementCollection
    @CollectionTable(name = "mvp_project_modules",
        joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "module_name")
    private List<String> selectedModules = new ArrayList<>();

    private LocalDateTime deadline;
    private LocalDateTime deployedAt;

    @Column(updatable = false) private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist protected void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
