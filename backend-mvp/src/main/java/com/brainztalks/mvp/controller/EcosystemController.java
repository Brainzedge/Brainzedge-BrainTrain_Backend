package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.response.ApiResponse;
import com.brainztalks.mvp.entity.ApiGatewayRoute;
import com.brainztalks.mvp.entity.EcosystemPortal;
import com.brainztalks.mvp.repository.ApiGatewayRouteRepository;
import com.brainztalks.mvp.repository.EcosystemPortalRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationListener;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/ecosystem")
@RequiredArgsConstructor
@Tag(name = "Ecosystem", description = "BrainzTalks 8-portal ecosystem management (PDF Section 5 & 6)")
public class EcosystemController {

    private final EcosystemPortalRepository portalRepo;
    private final ApiGatewayRouteRepository gatewayRepo;

    // ── Portals ───────────────────────────────────────────────

    @GetMapping("/portals")
    @Operation(summary = "List all 8 BrainzTalks portals (PDF Section 5)")
    public ResponseEntity<ApiResponse<List<EcosystemPortal>>> listPortals() {
        return ResponseEntity.ok(ApiResponse.ok(portalRepo.findByActiveTrue()));
    }

    @GetMapping("/portals/{subdomain}")
    @Operation(summary = "Get portal by subdomain")
    public ResponseEntity<ApiResponse<EcosystemPortal>> getPortal(@PathVariable String subdomain) {
        return portalRepo.findBySubdomain(subdomain)
                .map(p -> ResponseEntity.ok(ApiResponse.ok(p)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/portals")
    @Operation(summary = "Register a new ecosystem portal (admin)")
    public ResponseEntity<ApiResponse<EcosystemPortal>> createPortal(
            @RequestBody EcosystemPortal portal) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Portal registered", portalRepo.save(portal)));
    }

    // ── API Gateway Routes (PDF Section 10) ───────────────────

    @GetMapping("/gateway/routes")
    @Operation(summary = "List API gateway routes (PDF Section 10 - api.brainztalks.com)")
    public ResponseEntity<ApiResponse<List<ApiGatewayRoute>>> listRoutes() {
        return ResponseEntity.ok(ApiResponse.ok(gatewayRepo.findByActiveTrue()));
    }

    @PostMapping("/gateway/routes")
    @Operation(summary = "Add API gateway route (admin)")
    public ResponseEntity<ApiResponse<ApiGatewayRoute>> addRoute(
            @RequestBody ApiGatewayRoute route) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Route added", gatewayRepo.save(route)));
    }

    // ── Architecture info from PDF ─────────────────────────────

    @GetMapping("/architecture")
    @Operation(summary = "Platform architecture overview (from PDF)")
    public ResponseEntity<ApiResponse<Map<String, Object>>> architecture() {
        Map<String, Object> arch = new LinkedHashMap<>();

        arch.put("document", "BrainTrain LLP & BrainzTalks Platform Architecture & Development Document");

        arch.put("layer1", Map.of(
            "name", "Corporate Platform",
            "domain", "braintrainllp.in",
            "purpose", "Corporate identity and governance",
            "backend", "Java Spring Boot (port 8080)",
            "frontend", "Next.js 14",
            "database", "PostgreSQL - braintraindb"
        ));

        arch.put("layer2", Map.of(
            "name", "Innovation Ecosystem Platform",
            "domain", "brainztalks.com",
            "purpose", "Product, training, marketplace, and incubation ecosystem",
            "backend", "Java Spring Boot (port 8081)",
            "apiGateway", "api.brainztalks.com",
            "sso", "auth.brainztalks.com",
            "database", "PostgreSQL - brainztalks_mvp"
        ));

        arch.put("portals", List.of(
            Map.of("subdomain", "learn",         "name", "AI Training",      "features", List.of("AI courses", "AI lab sessions", "Skill certification", "Student internships")),
            Map.of("subdomain", "marketplace",   "name", "AI Marketplace",   "features", List.of("AI tools", "Automation services", "AI APIs", "Model libraries")),
            Map.of("subdomain", "mvp",           "name", "MVP Incubator",     "examples", List.of("livestock", "agriculture", "homefoods", "kirana", "cosmetology", "healthcare")),
            Map.of("subdomain", "consult",       "name", "AI Consulting",     "services", List.of("AI strategy", "Automation consulting", "Enterprise AI", "AI adoption roadmap")),
            Map.of("subdomain", "hackathon",     "name", "Hackathon & Talent","functions", List.of("Hackathons", "Student competitions", "Internship opportunities", "Skill repository")),
            Map.of("subdomain", "tools",         "name", "AI Tools",          "contains", List.of("AI utilities", "Automation tools", "Developer APIs", "Micro SaaS tools")),
            Map.of("subdomain", "research",      "name", "R&D",               "activities", List.of("Industrial AI research", "Academic collaborations", "White papers")),
            Map.of("subdomain", "aatmanirbhar",  "name", "AI Awareness",      "focus", List.of("AI awareness programs", "Digital literacy", "Government collaborations"))
        ));

        arch.put("sso", Map.of(
            "domain", "auth.brainztalks.com",
            "description", "Single Sign-On — user logs in once, accesses all portals",
            "section", "PDF Section 8"
        ));

        arch.put("apiGateway", Map.of(
            "domain", "api.brainztalks.com",
            "benefits", List.of("Central security", "Logging", "Rate limiting", "API management"),
            "routes", List.of("training service", "marketplace service", "consulting service", "auth service"),
            "section", "PDF Section 10"
        ));

        arch.put("devops", Map.of(
            "repositories", List.of("braintrain-platform", "brainztalks-platform", "brainztalks-auth-service",
                    "brainztalks-marketplace", "brainztalks-training", "brainztalks-mvp-incubator"),
            "deployment", List.of("Docker", "CI/CD pipelines", "GitHub Actions"),
            "section", "PDF Section 11"
        ));

        arch.put("longTermVision", Map.of(
            "braintrainllp", "AI innovation holding company",
            "brainztalks", "AI ecosystem platform",
            "mvpSpinoffs", List.of("startups", "joint ventures", "research collaborations", "sector-specific companies"),
            "section", "PDF Section 13"
        ));

        arch.put("responsibility", Map.of(
            "monikaSingh", "braintrainllp.in - Corporate Platform",
            "internTeam", "brainztalks.com - Innovation Ecosystem Platform",
            "section", "PDF Section 14"
        ));

        return ResponseEntity.ok(ApiResponse.ok(arch));
    }
}


/**
 * Seeds the 8 ecosystem portals on startup (PDF Section 6)
 */
@Component
@RequiredArgsConstructor
class EcosystemPortalSeeder implements ApplicationListener<ApplicationReadyEvent> {

    private final EcosystemPortalRepository portalRepo;

    @Override
    public void onApplicationEvent(ApplicationReadyEvent event) {
        if (portalRepo.count() > 0) return; // already seeded

        List<EcosystemPortal> portals = List.of(
            EcosystemPortal.builder()
                .subdomain("learn").fullDomain("learn.brainztalks.com")
                .name("AI Training Platform").category("TRAINING")
                .description("AI courses, lab sessions, industry training, skill certification, student internships")
                .features(List.of("AI courses", "AI lab sessions", "Industry training", "Skill certification", "Student internships"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("marketplace").fullDomain("marketplace.brainztalks.com")
                .name("AI Marketplace").category("MARKETPLACE")
                .description("AI tools, automation services, digital products, AI APIs, model libraries")
                .features(List.of("AI tools", "Automation services", "Digital products", "AI APIs", "Model libraries"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("mvp").fullDomain("mvp.brainztalks.com")
                .name("MVP Incubator Platform").category("INCUBATOR")
                .description("Test early-stage business ideas — successful MVPs become independent platforms")
                .features(List.of("Idea testing", "MVP building", "Mentorship", "Platform launch"))
                .mvpExamples(List.of("livestock", "agriculture", "homefoods", "kirana", "cosmetology", "healthcare"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("consult").fullDomain("consult.brainztalks.com")
                .name("AI Consulting Platform").category("CONSULTING")
                .description("AI strategy, automation consulting, enterprise AI solutions, AI adoption roadmap")
                .features(List.of("AI strategy", "Automation consulting", "Enterprise AI solutions", "AI adoption roadmap"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("hackathon").fullDomain("hackathon.brainztalks.com")
                .name("Hackathon & Talent Platform").category("HACKATHON")
                .description("Hackathons, student competitions, internship opportunities, skill repository")
                .features(List.of("Hackathons", "Student competitions", "Internship opportunities", "Skill repository", "Research collaboration"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("tools").fullDomain("tools.brainztalks.com")
                .name("AI Tools Platform").category("TOOLS")
                .description("AI utilities, automation tools, developer APIs, AI assistants, micro SaaS tools")
                .features(List.of("AI utilities", "Automation tools", "Developer APIs", "AI assistants", "Micro SaaS tools"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("research").fullDomain("research.brainztalks.com")
                .name("Research & Development").category("RESEARCH")
                .description("Industrial AI research, academic collaborations, white papers, technology experiments")
                .features(List.of("Industrial AI research", "Academic collaborations", "White papers", "Technology experiments"))
                .ssoEnabled(true).active(true).build(),

            EcosystemPortal.builder()
                .subdomain("aatmanirbhar").fullDomain("aatmanirbhar.brainztalks.com")
                .name("AI Awareness Initiative").category("AWARENESS")
                .description("AI awareness programs, digital literacy, government collaborations, community training")
                .features(List.of("AI awareness programs", "Digital literacy", "Government collaborations", "Community training programs"))
                .ssoEnabled(true).active(true).build()
        );

        portalRepo.saveAll(portals);
    }
}
