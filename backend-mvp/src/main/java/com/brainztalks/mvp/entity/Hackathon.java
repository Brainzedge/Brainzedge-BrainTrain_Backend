package com.brainztalks.mvp.entity;

import com.brainztalks.mvp.enums.HackathonStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "hackathons")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class Hackathon {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String title;
    @Column(columnDefinition = "TEXT") private String description;
    private String theme;
    private String prizePool;
    private Integer maxTeams;
    private Integer teamSize;

    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private LocalDateTime reviewEndDate;
    private LocalDateTime registrationDeadline;

    @Enumerated(EnumType.STRING)
    private HackathonStatus status = HackathonStatus.UPCOMING;

    private boolean registrationOpen = true;

    @Column(updatable = false) private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist protected void onCreate() { createdAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
