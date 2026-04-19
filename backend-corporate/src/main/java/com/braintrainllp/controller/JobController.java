package com.braintrainllp.controller;

import com.braintrainllp.dto.request.*;
import com.braintrainllp.dto.response.*;
import com.braintrainllp.entity.*;
import com.braintrainllp.enums.JobStatus;
import com.braintrainllp.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/jobs")
@RequiredArgsConstructor
@Tag(name = "Careers", description = "Job listings and applications")
public class JobController {

    private final JobPostingRepository jobRepo;
    private final JobApplicationRepository appRepo;

    // ── Public Endpoints ──────────────────────────────────────

    @GetMapping("/public")
    @Operation(summary = "List open jobs (public)")
    public ResponseEntity<ApiResponse<List<JobPostingResponse>>> listOpenJobs() {
        List<JobPostingResponse> jobs = jobRepo
                .findByStatusOrderByCreatedAtDesc(JobStatus.OPEN)
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(jobs));
    }

    @GetMapping("/public/{slug}")
    @Operation(summary = "Get job by slug (public)")
    public ResponseEntity<ApiResponse<JobPostingResponse>> getJob(@PathVariable String slug) {
        return jobRepo.findBySlug(slug)
                .map(j -> ResponseEntity.ok(ApiResponse.ok(toResponse(j))))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/public/{jobId}/apply")
    @Operation(summary = "Apply for a job (public)")
    public ResponseEntity<ApiResponse<String>> apply(
            @PathVariable String jobId,
            @Valid @RequestBody JobApplicationRequest req) {
        JobPosting job = jobRepo.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        if (job.getStatus() != JobStatus.OPEN)
            return ResponseEntity.badRequest().body(ApiResponse.error("Job is not accepting applications"));
        JobApplication app = JobApplication.builder()
                .job(job).fullName(req.getFullName()).email(req.getEmail())
                .phone(req.getPhone()).resumeUrl(req.getResumeUrl())
                .coverLetter(req.getCoverLetter()).linkedinUrl(req.getLinkedinUrl())
                .build();
        appRepo.save(app);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Application submitted successfully", app.getId()));
    }

    // ── Admin Endpoints ───────────────────────────────────────

    @GetMapping
    @Operation(summary = "List all jobs (admin)")
    public ResponseEntity<ApiResponse<List<JobPostingResponse>>> listAll() {
        List<JobPostingResponse> jobs = jobRepo.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(jobs));
    }

    @PostMapping
    @Operation(summary = "Create job posting (admin)")
    public ResponseEntity<ApiResponse<JobPostingResponse>> create(@Valid @RequestBody JobPostingRequest req) {
        String slug = req.getTitle().toLowerCase().replaceAll("[^a-z0-9]+", "-");
        JobPosting job = JobPosting.builder()
                .title(req.getTitle()).slug(slug).department(req.getDepartment())
                .location(req.getLocation() != null ? req.getLocation() : "Remote")
                .jobType(req.getJobType() != null ? req.getJobType() : "Full-time")
                .experience(req.getExperience()).description(req.getDescription())
                .requirements(req.getRequirements()).responsibilities(req.getResponsibilities())
                .benefits(req.getBenefits()).salaryRange(req.getSalaryRange())
                .status(req.getStatus() != null ? req.getStatus() : JobStatus.DRAFT)
                .deadline(req.getDeadline()).build();
        jobRepo.save(job);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Job created", toResponse(job)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update job posting (admin)")
    public ResponseEntity<ApiResponse<JobPostingResponse>> update(
            @PathVariable String id, @Valid @RequestBody JobPostingRequest req) {
        JobPosting job = jobRepo.findById(id).orElseThrow(() -> new RuntimeException("Job not found"));
        job.setTitle(req.getTitle()); job.setDepartment(req.getDepartment());
        job.setLocation(req.getLocation()); job.setJobType(req.getJobType());
        job.setExperience(req.getExperience()); job.setDescription(req.getDescription());
        job.setRequirements(req.getRequirements()); job.setResponsibilities(req.getResponsibilities());
        job.setBenefits(req.getBenefits()); job.setSalaryRange(req.getSalaryRange());
        if (req.getStatus() != null) job.setStatus(req.getStatus());
        job.setDeadline(req.getDeadline());
        jobRepo.save(job);
        return ResponseEntity.ok(ApiResponse.ok("Job updated", toResponse(job)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete job posting (admin)")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        jobRepo.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Job deleted", id));
    }

    @GetMapping("/applications")
    @Operation(summary = "List all applications (admin)")
    public ResponseEntity<ApiResponse<List<?>>> applications() {
        return ResponseEntity.ok(ApiResponse.ok(appRepo.findAllByOrderByAppliedAtDesc()));
    }

    private JobPostingResponse toResponse(JobPosting j) {
        return JobPostingResponse.builder()
                .id(j.getId()).title(j.getTitle()).slug(j.getSlug())
                .department(j.getDepartment()).location(j.getLocation())
                .jobType(j.getJobType()).experience(j.getExperience())
                .description(j.getDescription()).requirements(j.getRequirements())
                .responsibilities(j.getResponsibilities()).benefits(j.getBenefits())
                .salaryRange(j.getSalaryRange()).status(j.getStatus())
                .deadline(j.getDeadline()).createdAt(j.getCreatedAt()).build();
    }
}
