package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.request.ReusableModuleRequest;
import com.brainztalks.mvp.dto.response.ApiResponse;
import com.brainztalks.mvp.entity.*;
import com.brainztalks.mvp.enums.ModuleCategory;
import com.brainztalks.mvp.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/modules")
@RequiredArgsConstructor
@Tag(name = "Reusable Modules", description = "Module library — core of MVP Factory")
public class ReusableModuleController {

    private final ReusableModuleRepository moduleRepo;
    private final MvpProjectRepository projectRepo;
    private final UserRepository userRepo;

    @GetMapping("/public")
    @Operation(summary = "List published modules (public)")
    public ResponseEntity<ApiResponse<List<ReusableModule>>> listPublished(
            @RequestParam(required = false) ModuleCategory category) {
        List<ReusableModule> list = category != null
                ? moduleRepo.findByCategory(category)
                : moduleRepo.findByPublishedTrue();
        return ResponseEntity.ok(ApiResponse.ok(list));
    }

    @GetMapping("/public/top")
    @Operation(summary = "Top modules by reuse count")
    public ResponseEntity<ApiResponse<List<ReusableModule>>> topModules() {
        return ResponseEntity.ok(ApiResponse.ok(moduleRepo.findTopByReuseCount()));
    }

    @GetMapping
    @Operation(summary = "List all modules (admin)")
    public ResponseEntity<ApiResponse<List<ReusableModule>>> listAll() {
        return ResponseEntity.ok(ApiResponse.ok(moduleRepo.findAll()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get module by ID")
    public ResponseEntity<ApiResponse<ReusableModule>> getById(@PathVariable String id) {
        return moduleRepo.findById(id)
                .map(m -> ResponseEntity.ok(ApiResponse.ok(m)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Create reusable module")
    public ResponseEntity<ApiResponse<ReusableModule>> create(@Valid @RequestBody ReusableModuleRequest req,
            @RequestHeader("Authorization") String authHeader) {
        ReusableModule.ReusableModuleBuilder builder = ReusableModule.builder()
                .name(req.getName()).description(req.getDescription())
                .category(req.getCategory()).version(req.getVersion())
                .githubUrl(req.getGithubUrl()).documentationUrl(req.getDocumentationUrl())
                .tags(req.getTags()).published(req.isPublished()).reuseCount(0);

        if (req.getSourceProjectId() != null)
            projectRepo.findById(req.getSourceProjectId()).ifPresent(builder::sourceProject);

        ReusableModule module = moduleRepo.save(builder.build());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Module created successfully", module));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update module")
    public ResponseEntity<ApiResponse<ReusableModule>> update(
            @PathVariable String id, @Valid @RequestBody ReusableModuleRequest req) {
        ReusableModule m = moduleRepo.findById(id).orElseThrow(() -> new RuntimeException("Module not found"));
        m.setName(req.getName()); m.setDescription(req.getDescription());
        if (req.getCategory() != null) m.setCategory(req.getCategory());
        if (req.getVersion() != null) m.setVersion(req.getVersion());
        if (req.getGithubUrl() != null) m.setGithubUrl(req.getGithubUrl());
        if (req.getDocumentationUrl() != null) m.setDocumentationUrl(req.getDocumentationUrl());
        if (req.getTags() != null) m.setTags(req.getTags());
        m.setPublished(req.isPublished());
        return ResponseEntity.ok(ApiResponse.ok("Module updated", moduleRepo.save(m)));
    }

    @PostMapping("/{id}/use")
    @Operation(summary = "Increment reuse count")
    public ResponseEntity<ApiResponse<String>> incrementReuse(@PathVariable String id) {
        ReusableModule m = moduleRepo.findById(id).orElseThrow(() -> new RuntimeException("Module not found"));
        m.setReuseCount(m.getReuseCount() + 1);
        moduleRepo.save(m);
        return ResponseEntity.ok(ApiResponse.ok("Reuse count updated to " + m.getReuseCount(), id));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete module")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        moduleRepo.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Module deleted", id));
    }
}
