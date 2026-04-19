package com.braintrainllp.entity;

import com.braintrainllp.enums.ContactStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "contact_messages")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class ContactMessage {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String name;
    @Column(nullable = false) private String email;
    private String phone;
    private String subject;
    @Column(columnDefinition = "TEXT", nullable = false) private String message;

    @Enumerated(EnumType.STRING)
    private ContactStatus status = ContactStatus.NEW;

    @Column(updatable = false) private LocalDateTime createdAt;

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
}
