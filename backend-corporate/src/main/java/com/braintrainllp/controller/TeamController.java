package com.braintrainllp.controller;
import com.braintrainllp.dto.request.TeamMemberRequest;
import com.braintrainllp.dto.response.*;
import com.braintrainllp.entity.TeamMember;
import com.braintrainllp.repository.TeamMemberRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;
@RestController @RequestMapping("/api/v1/team") @RequiredArgsConstructor
@Tag(name = "Team", description = "Team members")
public class TeamController {
    private final TeamMemberRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<TeamMemberResponse>>> list() {
        List<TeamMemberResponse> list = repo.findByActiveTrueOrderByOrderIndexAsc().stream().map(m ->
            TeamMemberResponse.builder().id(m.getId()).name(m.getName()).designation(m.getDesignation())
                .bio(m.getBio()).photoUrl(m.getPhotoUrl()).linkedinUrl(m.getLinkedinUrl())
                .email(m.getEmail()).isFounder(m.isFounder()).orderIndex(m.getOrderIndex()).build()
        ).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(list));
    }
    @PostMapping public ResponseEntity<ApiResponse<TeamMember>> create(@Valid @RequestBody TeamMemberRequest req) {
        TeamMember m = TeamMember.builder().name(req.getName()).designation(req.getDesignation())
            .bio(req.getBio()).photoUrl(req.getPhotoUrl()).linkedinUrl(req.getLinkedinUrl())
            .email(req.getEmail()).orderIndex(req.getOrderIndex()).isFounder(req.isFounder()).build();
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Member added", repo.save(m)));
    }
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        repo.deleteById(id); return ResponseEntity.ok(ApiResponse.ok("Deleted", id));
    }
}
