package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.response.*;
import com.brainztalks.mvp.enums.*;
import com.brainztalks.mvp.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Dashboard & Public")
public class DashboardController {

    private final MvpProjectRepository projectRepo;
    private final ReusableModuleRepository moduleRepo;
    private final TeamRepository teamRepo;
    private final HackathonRepository hackathonRepo;
    private final UserRepository userRepo;

    @GetMapping("/health")
    @Operation(summary = "Health check")
    public ResponseEntity<ApiResponse<Map<String, String>>> health() {
        return ResponseEntity.ok(ApiResponse.ok(Map.of(
            "status", "healthy",
            "app", "BrainzTalks MVP Factory API",
            "version", "1.0.0",
            "docs", "http://localhost:8081/swagger-ui.html"
        )));
    }

    @GetMapping("/dashboard/stats")
    @Operation(summary = "Get platform statistics")
    public ResponseEntity<ApiResponse<DashboardStats>> stats() {
        DashboardStats stats = DashboardStats.builder()
                .totalProjects(projectRepo.count())
                .activeProjects(projectRepo.countByStatus(MvpStatus.IN_PROGRESS))
                .deployedProjects(projectRepo.countByStatus(MvpStatus.DEPLOYED))
                .totalModules(moduleRepo.count())
                .publishedModules(moduleRepo.findByPublishedTrue().size())
                .totalTeams(teamRepo.count())
                .totalHackathons(hackathonRepo.count())
                .activeHackathons(hackathonRepo.findByStatus(HackathonStatus.ACTIVE).size())
                .totalUsers(userRepo.count())
                .build();
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }

    @GetMapping("/scenarios")
    @Operation(summary = "List all MVP scenarios")
    public ResponseEntity<ApiResponse<MvpScenario[]>> scenarios() {
        return ResponseEntity.ok(ApiResponse.ok(MvpScenario.values()));
    }

    @GetMapping("/module-categories")
    @Operation(summary = "List all module categories")
    public ResponseEntity<ApiResponse<ModuleCategory[]>> moduleCategories() {
        return ResponseEntity.ok(ApiResponse.ok(ModuleCategory.values()));
    }
}
