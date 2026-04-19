package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.request.*;
import com.brainztalks.mvp.dto.response.ApiResponse;
import com.brainztalks.mvp.entity.*;
import com.brainztalks.mvp.enums.HackathonStatus;
import com.brainztalks.mvp.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/hackathons")
@RequiredArgsConstructor
@Tag(name = "Hackathons", description = "7-day sprint hackathons")
public class HackathonController {

    private final HackathonRepository hackathonRepo;
    private final SubmissionRepository submissionRepo;
    private final TeamRepository teamRepo;
    private final MvpProjectRepository projectRepo;

    @GetMapping("/public")
    @Operation(summary = "List active hackathons (public)")
    public ResponseEntity<ApiResponse<List<Hackathon>>> listPublic() {
        return ResponseEntity.ok(ApiResponse.ok(hackathonRepo.findByRegistrationOpenTrue()));
    }

    @GetMapping
    @Operation(summary = "List all hackathons (admin)")
    public ResponseEntity<ApiResponse<List<Hackathon>>> listAll() {
        return ResponseEntity.ok(ApiResponse.ok(hackathonRepo.findAll()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get hackathon by ID")
    public ResponseEntity<ApiResponse<Hackathon>> getById(@PathVariable String id) {
        return hackathonRepo.findById(id)
                .map(h -> ResponseEntity.ok(ApiResponse.ok(h)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Create hackathon (admin)")
    public ResponseEntity<ApiResponse<Hackathon>> create(@Valid @RequestBody HackathonRequest req) {
        Hackathon h = Hackathon.builder()
                .title(req.getTitle()).description(req.getDescription())
                .theme(req.getTheme()).prizePool(req.getPrizePool())
                .maxTeams(req.getMaxTeams())
                .teamSize(req.getTeamSize() != null ? req.getTeamSize() : 7) // 5-8 per doc
                .startDate(req.getStartDate()).endDate(req.getEndDate())
                .reviewEndDate(req.getReviewEndDate())
                .registrationDeadline(req.getRegistrationDeadline())
                .status(req.getStatus() != null ? req.getStatus() : HackathonStatus.UPCOMING)
                .registrationOpen(req.isRegistrationOpen())
                .build();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Hackathon created", hackathonRepo.save(h)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update hackathon (admin)")
    public ResponseEntity<ApiResponse<Hackathon>> update(
            @PathVariable String id, @Valid @RequestBody HackathonRequest req) {
        Hackathon h = hackathonRepo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        h.setTitle(req.getTitle()); h.setDescription(req.getDescription());
        h.setTheme(req.getTheme()); h.setPrizePool(req.getPrizePool());
        if (req.getStatus() != null) h.setStatus(req.getStatus());
        h.setRegistrationOpen(req.isRegistrationOpen());
        h.setStartDate(req.getStartDate()); h.setEndDate(req.getEndDate());
        h.setReviewEndDate(req.getReviewEndDate());
        return ResponseEntity.ok(ApiResponse.ok("Updated", hackathonRepo.save(h)));
    }

    // ── Submissions ────────────────────────────────────────────

    @PostMapping("/{id}/submit")
    @Operation(summary = "Submit hackathon deliverables")
    public ResponseEntity<ApiResponse<Submission>> submit(
            @PathVariable String id,
            @Valid @RequestBody SubmissionRequest req) {
        Hackathon hackathon = hackathonRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Hackathon not found"));
        Team team = teamRepo.findById(req.getTeamId())
                .orElseThrow(() -> new RuntimeException("Team not found"));

        Submission.SubmissionBuilder builder = Submission.builder()
                .hackathon(hackathon).team(team)
                .deployedUrl(req.getDeployedUrl()).githubUrl(req.getGithubUrl())
                .architectureDiagramUrl(req.getArchitectureDiagramUrl())
                .toolUsageReportUrl(req.getToolUsageReportUrl())
                .painPointsReportUrl(req.getPainPointsReportUrl())
                .description(req.getDescription());

        if (req.getProjectId() != null)
            projectRepo.findById(req.getProjectId()).ifPresent(builder::project);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Submission received", submissionRepo.save(builder.build())));
    }

    @GetMapping("/{id}/submissions")
    @Operation(summary = "List submissions for a hackathon")
    public ResponseEntity<ApiResponse<List<Submission>>> getSubmissions(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(submissionRepo.findByHackathonId(id)));
    }

    @PatchMapping("/submissions/{submissionId}/evaluate")
    @Operation(summary = "Evaluate submission (admin/mentor)")
    public ResponseEntity<ApiResponse<Submission>> evaluate(
            @PathVariable String submissionId,
            @RequestParam Integer reusability,
            @RequestParam Integer architecture,
            @RequestParam Integer implementation,
            @RequestParam(required = false) String notes) {
        Submission s = submissionRepo.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
        s.setReusabilityScore(reusability);
        s.setArchitectureScore(architecture);
        s.setImplementationScore(implementation);
        s.setTotalScore(reusability + architecture + implementation);
        s.setEvaluatorNotes(notes);
        s.setEvaluated(true);
        return ResponseEntity.ok(ApiResponse.ok("Evaluated", submissionRepo.save(s)));
    }
}
