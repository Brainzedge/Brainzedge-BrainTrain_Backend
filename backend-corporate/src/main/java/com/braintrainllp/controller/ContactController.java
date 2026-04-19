package com.braintrainllp.controller;

import com.braintrainllp.dto.request.ContactRequest;
import com.braintrainllp.dto.response.ApiResponse;
import com.braintrainllp.entity.ContactMessage;
import com.braintrainllp.repository.ContactMessageRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/contact")
@RequiredArgsConstructor
@Tag(name = "Contact", description = "Contact form submissions")
public class ContactController {

    private final ContactMessageRepository contactRepo;

    @PostMapping
    @Operation(summary = "Submit contact form (public)")
    public ResponseEntity<ApiResponse<String>> submit(@Valid @RequestBody ContactRequest req) {
        ContactMessage msg = ContactMessage.builder()
                .name(req.getName()).email(req.getEmail()).phone(req.getPhone())
                .subject(req.getSubject()).message(req.getMessage()).build();
        contactRepo.save(msg);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Message received! We'll get back to you soon.", msg.getId()));
    }

    @GetMapping
    @Operation(summary = "List all messages (admin)")
    public ResponseEntity<ApiResponse<List<ContactMessage>>> listAll() {
        return ResponseEntity.ok(ApiResponse.ok(contactRepo.findAllByOrderByCreatedAtDesc()));
    }
}
