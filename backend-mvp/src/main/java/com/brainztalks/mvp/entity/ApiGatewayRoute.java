package com.brainztalks.mvp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "api_gateway_routes")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class ApiGatewayRoute {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false) private String routePath;
    @Column(nullable = false) private String targetService;
    private String serviceName;
    private String description;
    private boolean authRequired = true;
    private boolean rateLimitEnabled = true;
    private int rateLimitPerMinute = 100;
    private boolean loggingEnabled = true;
    private boolean active = true;

    @Column(updatable = false) private LocalDateTime createdAt;

    @PrePersist protected void onCreate() { createdAt = LocalDateTime.now(); }
}
