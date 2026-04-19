package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.request.TeamRequest;
import com.brainztalks.mvp.dto.response.ApiResponse;
import com.brainztalks.mvp.entity.*;
import com.brainztalks.mvp.repository.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/teams")
@RequiredArgsConstructor
@Tag(name = "Teams", description = "Manage MVP teams (5-8 members)")
public class TeamController {

    private final TeamRepository teamRepo;
    private final UserRepository userRepo;

    @GetMapping
    @Operation(summary = "List all teams")
    public ResponseEntity<ApiResponse<List<Team>>> list() {
        return ResponseEntity.ok(ApiResponse.ok(teamRepo.findByActiveTrue()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get team by ID")
    public ResponseEntity<ApiResponse<Team>> getById(@PathVariable String id) {
        return teamRepo.findById(id)
                .map(t -> ResponseEntity.ok(ApiResponse.ok(t)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Create a team")
    public ResponseEntity<ApiResponse<Team>> create(@Valid @RequestBody TeamRequest req) {
        Team.TeamBuilder builder = Team.builder()
                .name(req.getName()).description(req.getDescription());

        if (req.getLeadId() != null)
            userRepo.findById(req.getLeadId()).ifPresent(builder::lead);

        Set<User> members = new HashSet<>();
        if (req.getMemberIds() != null)
            req.getMemberIds().forEach(uid -> userRepo.findById(uid).ifPresent(members::add));
        builder.members(members);

        Team team = teamRepo.save(builder.build());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Team created", team));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update team")
    public ResponseEntity<ApiResponse<Team>> update(
            @PathVariable String id, @Valid @RequestBody TeamRequest req) {
        Team t = teamRepo.findById(id).orElseThrow(() -> new RuntimeException("Team not found"));
        t.setName(req.getName());
        t.setDescription(req.getDescription());
        if (req.getLeadId() != null) userRepo.findById(req.getLeadId()).ifPresent(t::setLead);
        if (req.getMemberIds() != null) {
            Set<User> members = new HashSet<>();
            req.getMemberIds().forEach(uid -> userRepo.findById(uid).ifPresent(members::add));
            t.setMembers(members);
        }
        return ResponseEntity.ok(ApiResponse.ok("Team updated", teamRepo.save(t)));
    }

    @PostMapping("/{id}/members/{userId}")
    @Operation(summary = "Add member to team")
    public ResponseEntity<ApiResponse<String>> addMember(
            @PathVariable String id, @PathVariable String userId) {
        Team t = teamRepo.findById(id).orElseThrow(() -> new RuntimeException("Team not found"));
        User u = userRepo.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        t.getMembers().add(u);
        teamRepo.save(t);
        return ResponseEntity.ok(ApiResponse.ok("Member added", userId));
    }

    @DeleteMapping("/{id}/members/{userId}")
    @Operation(summary = "Remove member from team")
    public ResponseEntity<ApiResponse<String>> removeMember(
            @PathVariable String id, @PathVariable String userId) {
        Team t = teamRepo.findById(id).orElseThrow(() -> new RuntimeException("Team not found"));
        t.getMembers().removeIf(u -> u.getId().equals(userId));
        teamRepo.save(t);
        return ResponseEntity.ok(ApiResponse.ok("Member removed", userId));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete team")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        Team t = teamRepo.findById(id).orElseThrow(() -> new RuntimeException("Team not found"));
        t.setActive(false);
        teamRepo.save(t);
        return ResponseEntity.ok(ApiResponse.ok("Team deleted", id));
    }
}
