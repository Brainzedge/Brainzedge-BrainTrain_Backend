package com.braintrainllp.controller;
import com.braintrainllp.dto.response.*;
import com.braintrainllp.repository.CorporateServiceRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;
@RestController @RequestMapping("/api/v1/services") @RequiredArgsConstructor
@Tag(name = "Services", description = "Corporate services")
public class ServiceController {
    private final CorporateServiceRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<ServiceResponse>>> list() {
        List<ServiceResponse> list = repo.findByActiveTrueOrderByOrderIndexAsc().stream().map(s ->
            ServiceResponse.builder().id(s.getId()).title(s.getTitle()).slug(s.getSlug())
                .description(s.getDescription()).icon(s.getIcon()).orderIndex(s.getOrderIndex()).build()
        ).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(list));
    }
}
