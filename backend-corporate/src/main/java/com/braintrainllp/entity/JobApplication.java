package com.braintrainllp.entity;

import com.braintrainllp.enums.ApplicationStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "job_applications")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class JobApplication {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id")
    private JobPosting job;

    @Column(nullable = false) private String fullName;
    @Column(nullable = false) private String email;
    private String phone;
    private String resumeUrl;
    @Column(columnDefinition = "TEXT") private String coverLetter;
    private String linkedinUrl;

    @Enumerated(EnumType.STRING)
    private ApplicationStatus status = ApplicationStatus.PENDING;

    private String notes;

    @Column(updatable = false) private LocalDateTime appliedAt;
    private LocalDateTime updatedAt;

    @PrePersist protected void onCreate() { appliedAt = updatedAt = LocalDateTime.now(); }
    @PreUpdate  protected void onUpdate() { updatedAt = LocalDateTime.now(); }
}
