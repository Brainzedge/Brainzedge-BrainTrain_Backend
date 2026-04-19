package com.braintrainllp.controller;
import com.braintrainllp.dto.response.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @Tag(name = "Public", description = "Public endpoints")
public class PublicController {
    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String,String>>> health() {
        return ResponseEntity.ok(ApiResponse.ok(Map.of(
            "status", "healthy", "app", "BrainTrain LLP Corporate API", "version", "1.0.0")));
    }
    @GetMapping("/api/company-info")
    public ResponseEntity<ApiResponse<Map<String,String>>> companyInfo() {
        return ResponseEntity.ok(ApiResponse.ok(Map.of(
            "name", "BrainTrain LLP",
            "tagline", "Building India's AI Innovation Ecosystem",
            "website", "https://braintrainllp.in",
            "ecosystem", "https://brainztalks.com",
            "contact", "hello@braintrainllp.in",
            "established", "2024")));
    }
}
