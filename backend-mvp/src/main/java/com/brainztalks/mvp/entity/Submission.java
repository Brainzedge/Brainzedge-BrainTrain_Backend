package com.brainztalks.mvp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "hackathon_submissions")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class Submission {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hackathon_id")
    private Hackathon hackathon;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "team_id")
    private Team team;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private MvpProject project;

    private String deployedUrl;
    private String githubUrl;
    private String architectureDiagramUrl;
    private String toolUsageReportUrl;
    private String painPointsReportUrl;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer reusabilityScore;
    private Integer architectureScore;
    private Integer implementationScore;
    private Integer totalScore;

    @Column(columnDefinition = "TEXT")
    private String evaluatorNotes;

    private boolean evaluated = false;

    @Column(updatable = false) private LocalDateTime submittedAt;
    private LocalDateTime updatedAt;

    @PrePersist protected void onCreate() { submittedAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
