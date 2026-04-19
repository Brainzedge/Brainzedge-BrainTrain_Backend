package com.brainztalks.mvp.controller;

import com.brainztalks.mvp.dto.request.*;
import com.brainztalks.mvp.dto.response.*;
import com.brainztalks.mvp.entity.User;
import com.brainztalks.mvp.enums.UserRole;
import com.brainztalks.mvp.repository.UserRepository;
import com.brainztalks.mvp.security.JwtUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication")
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;
    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    @Operation(summary = "Register new participant")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail()))
            return ResponseEntity.badRequest().body(ApiResponse.error("Email already registered"));

        User user = User.builder()
                .email(req.getEmail())
                .password(passwordEncoder.encode(req.getPassword()))
                .fullName(req.getFullName())
                .phone(req.getPhone())
                .bio(req.getBio())
                .githubUrl(req.getGithubUrl())
                .linkedinUrl(req.getLinkedinUrl())
                .role(UserRole.PARTICIPANT)
                .build();
        userRepo.save(user);

        String token = jwtUtil.generateToken(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Registration successful",
                AuthResponse.builder().token(token).id(user.getId())
                        .email(user.getEmail()).fullName(user.getFullName()).role(user.getRole()).build()));
    }

    @PostMapping("/login")
    @Operation(summary = "Login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        User user = (User) userDetailsService.loadUserByUsername(req.getEmail());
        String token = jwtUtil.generateToken(user);
        return ResponseEntity.ok(ApiResponse.ok("Login successful",
                AuthResponse.builder().token(token).id(user.getId())
                        .email(user.getEmail()).fullName(user.getFullName()).role(user.getRole()).build()));
    }

    @GetMapping("/me")
    @Operation(summary = "Get current user")
    public ResponseEntity<ApiResponse<AuthResponse>> me(@RequestHeader("Authorization") String header) {
        String username = jwtUtil.extractUsername(header.substring(7));
        User user = (User) userDetailsService.loadUserByUsername(username);
        return ResponseEntity.ok(ApiResponse.ok(
                AuthResponse.builder().id(user.getId()).email(user.getEmail())
                        .fullName(user.getFullName()).role(user.getRole()).build()));
    }
}
