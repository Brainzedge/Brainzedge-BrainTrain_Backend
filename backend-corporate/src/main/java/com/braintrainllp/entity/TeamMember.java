package com.braintrainllp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "team_members")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class TeamMember {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String name;
    @Column(nullable = false) private String designation;
    @Column(columnDefinition = "TEXT") private String bio;
    private String photoUrl;
    private String linkedinUrl;
    private String email;
    private Integer orderIndex = 0;
    private boolean isFounder = false;
    private boolean active = true;

    @Column(updatable = false) private LocalDateTime createdAt;

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
}
