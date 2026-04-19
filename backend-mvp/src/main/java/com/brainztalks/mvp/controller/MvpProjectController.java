package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.request.MvpProjectRequest;
import com.brainztalks.mvp.dto.response.*;
import com.brainztalks.mvp.entity.*;
import com.brainztalks.mvp.enums.*;
import com.brainztalks.mvp.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/projects")
@RequiredArgsConstructor
@Tag(name = "MVP Projects", description = "Manage MVP projects")
public class MvpProjectController {

    private final MvpProjectRepository projectRepo;
    private final TeamRepository teamRepo;

    @GetMapping
    @Operation(summary = "List all projects")
    public ResponseEntity<ApiResponse<List<MvpProjectResponse>>> list(
            @RequestParam(required = false) MvpStatus status,
            @RequestParam(required = false) MvpScenario scenario) {
        List<MvpProject> projects;
        if (status != null) projects = projectRepo.findByStatus(status);
        else if (scenario != null) projects = projectRepo.findByScenario(scenario);
        else projects = projectRepo.findAll();
        return ResponseEntity.ok(ApiResponse.ok(projects.stream().map(this::toResponse).collect(Collectors.toList())));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get project by ID")
    public ResponseEntity<ApiResponse<MvpProjectResponse>> getById(@PathVariable String id) {
        return projectRepo.findById(id)
                .map(p -> ResponseEntity.ok(ApiResponse.ok(toResponse(p))))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/team/{teamId}")
    @Operation(summary = "Get projects by team")
    public ResponseEntity<ApiResponse<List<MvpProjectResponse>>> getByTeam(@PathVariable String teamId) {
        List<MvpProjectResponse> list = projectRepo.findByTeamId(teamId)
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(list));
    }

    @PostMapping
    @Operation(summary = "Create MVP project")
    public ResponseEntity<ApiResponse<MvpProjectResponse>> create(@Valid @RequestBody MvpProjectRequest req) {
        MvpProject.MvpProjectBuilder builder = MvpProject.builder()
                .title(req.getTitle()).description(req.getDescription())
                .scenario(req.getScenario())
                .status(req.getStatus() != null ? req.getStatus() : MvpStatus.DRAFT)
                .githubUrl(req.getGithubUrl()).deployedUrl(req.getDeployedUrl())
                .architectureDiagramUrl(req.getArchitectureDiagramUrl())
                .progressPercent(req.getProgressPercent() != null ? req.getProgressPercent() : 0)
                .deadline(req.getDeadline())
                .selectedModules(req.getSelectedModules());

        if (req.getTeamId() != null)
            teamRepo.findById(req.getTeamId()).ifPresent(builder::team);

        MvpProject project = projectRepo.save(builder.build());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Project created", toResponse(project)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update MVP project")
    public ResponseEntity<ApiResponse<MvpProjectResponse>> update(
            @PathVariable String id, @Valid @RequestBody MvpProjectRequest req) {
        MvpProject p = projectRepo.findById(id).orElseThrow(() -> new RuntimeException("Project not found"));
        p.setTitle(req.getTitle());
        p.setDescription(req.getDescription());
        if (req.getScenario() != null) p.setScenario(req.getScenario());
        if (req.getStatus() != null) {
            p.setStatus(req.getStatus());
            if (req.getStatus() == MvpStatus.DEPLOYED) p.setDeployedAt(LocalDateTime.now());
        }
        if (req.getGithubUrl() != null) p.setGithubUrl(req.getGithubUrl());
        if (req.getDeployedUrl() != null) p.setDeployedUrl(req.getDeployedUrl());
        if (req.getArchitectureDiagramUrl() != null) p.setArchitectureDiagramUrl(req.getArchitectureDiagramUrl());
        if (req.getProgressPercent() != null) p.setProgressPercent(req.getProgressPercent());
        if (req.getDeadline() != null) p.setDeadline(req.getDeadline());
        if (req.getSelectedModules() != null) p.setSelectedModules(req.getSelectedModules());
        if (req.getTeamId() != null) teamRepo.findById(req.getTeamId()).ifPresent(p::setTeam);
        projectRepo.save(p);
        return ResponseEntity.ok(ApiResponse.ok("Project updated", toResponse(p)));
    }

    @PatchMapping("/{id}/progress")
    @Operation(summary = "Update progress percentage")
    public ResponseEntity<ApiResponse<String>> updateProgress(
            @PathVariable String id, @RequestParam Integer progress) {
        MvpProject p = projectRepo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        p.setProgressPercent(Math.min(100, Math.max(0, progress)));
        projectRepo.save(p);
        return ResponseEntity.ok(ApiResponse.ok("Progress updated to " + progress + "%", id));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete project")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        projectRepo.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Project deleted", id));
    }

    private MvpProjectResponse toResponse(MvpProject p) {
        return MvpProjectResponse.builder()
                .id(p.getId()).title(p.getTitle()).description(p.getDescription())
                .scenario(p.getScenario()).status(p.getStatus())
                .teamId(p.getTeam() != null ? p.getTeam().getId() : null)
                .teamName(p.getTeam() != null ? p.getTeam().getName() : null)
                .githubUrl(p.getGithubUrl()).deployedUrl(p.getDeployedUrl())
                .architectureDiagramUrl(p.getArchitectureDiagramUrl())
                .progressPercent(p.getProgressPercent())
                .selectedModules(p.getSelectedModules())
                .deadline(p.getDeadline()).deployedAt(p.getDeployedAt())
                .createdAt(p.getCreatedAt()).build();
    }
}
