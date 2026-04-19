package com.brainztalks.mvp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name = "ecosystem_portals")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class EcosystemPortal {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false, unique = true) private String subdomain;
    @Column(nullable = false) private String fullDomain;
    @Column(nullable = false) private String name;
    @Column(columnDefinition = "TEXT") private String description;
    private String category;
    private String backendServiceUrl;

    @ElementCollection
    @CollectionTable(name = "portal_features",
        joinColumns = @JoinColumn(name = "portal_id"))
    @Column(name = "feature")
    private List<String> features = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "portal_mvp_examples",
        joinColumns = @JoinColumn(name = "portal_id"))
    @Column(name = "example")
    private List<String> mvpExamples = new ArrayList<>();

    private boolean active = true;
    private boolean ssoEnabled = true;

    @Column(updatable = false) private LocalDateTime createdAt;

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
}
