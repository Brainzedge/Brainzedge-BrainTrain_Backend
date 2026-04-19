package com.braintrainllp.controller;

import com.braintrainllp.dto.request.LoginRequest;
import com.braintrainllp.dto.response.ApiResponse;
import com.braintrainllp.dto.response.AuthResponse;
import com.braintrainllp.entity.User;
import com.braintrainllp.security.JwtUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Login and token management")
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;
    private final UserDetailsService userDetailsService;

    @PostMapping("/login")
    @Operation(summary = "Admin login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        User user = (User) userDetailsService.loadUserByUsername(req.getEmail());
        String token = jwtUtil.generateToken(user);
        AuthResponse response = AuthResponse.builder()
                .token(token).id(user.getId()).email(user.getEmail())
                .fullName(user.getFullName()).role(user.getRole())
                .build();
        return ResponseEntity.ok(ApiResponse.ok("Login successful", response));
    }

    @GetMapping("/me")
    @Operation(summary = "Get current user")
    public ResponseEntity<ApiResponse<AuthResponse>> me(
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractUsername(token);
        User user = (User) userDetailsService.loadUserByUsername(email);
        AuthResponse response = AuthResponse.builder()
                .id(user.getId()).email(user.getEmail())
                .fullName(user.getFullName()).role(user.getRole())
                .build();
        return ResponseEntity.ok(ApiResponse.ok(response));
    }
}
