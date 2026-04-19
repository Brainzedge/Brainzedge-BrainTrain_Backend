package com.braintrainllp.controller;

import com.braintrainllp.dto.request.NewsRequest;
import com.braintrainllp.dto.response.*;
import com.braintrainllp.entity.NewsArticle;
import com.braintrainllp.enums.NewsStatus;
import com.braintrainllp.repository.NewsArticleRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/news")
@RequiredArgsConstructor
@Tag(name = "News", description = "News and announcements")
public class NewsController {

    private final NewsArticleRepository newsRepo;

    @GetMapping("/public")
    @Operation(summary = "List published articles (public)")
    public ResponseEntity<ApiResponse<List<NewsResponse>>> listPublished() {
        List<NewsResponse> list = newsRepo
                .findByStatusOrderByPublishedAtDesc(NewsStatus.PUBLISHED)
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(list));
    }

    @GetMapping("/public/{slug}")
    @Operation(summary = "Get article by slug (public)")
    public ResponseEntity<ApiResponse<NewsResponse>> getBySlug(@PathVariable String slug) {
        return newsRepo.findBySlug(slug)
                .map(a -> ResponseEntity.ok(ApiResponse.ok(toResponse(a))))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    @Operation(summary = "List all articles (admin)")
    public ResponseEntity<ApiResponse<List<NewsResponse>>> listAll() {
        List<NewsResponse> list = newsRepo.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(list));
    }

    @PostMapping
    @Operation(summary = "Create article (admin)")
    public ResponseEntity<ApiResponse<NewsResponse>> create(@Valid @RequestBody NewsRequest req) {
        String slug = req.getTitle().toLowerCase().replaceAll("[^a-z0-9]+", "-");
        if (newsRepo.existsBySlug(slug)) slug = slug + "-" + System.currentTimeMillis();
        NewsArticle article = NewsArticle.builder()
                .title(req.getTitle()).slug(slug).summary(req.getSummary())
                .content(req.getContent()).coverImage(req.getCoverImage())
                .category(req.getCategory() != null ? req.getCategory() : "General")
                .status(req.getStatus() != null ? req.getStatus() : NewsStatus.DRAFT)
                .publishedAt(req.getStatus() == NewsStatus.PUBLISHED ? LocalDateTime.now() : null)
                .build();
        newsRepo.save(article);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Article created", toResponse(article)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update article (admin)")
    public ResponseEntity<ApiResponse<NewsResponse>> update(
            @PathVariable String id, @Valid @RequestBody NewsRequest req) {
        NewsArticle article = newsRepo.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        article.setTitle(req.getTitle()); article.setSummary(req.getSummary());
        article.setContent(req.getContent()); article.setCoverImage(req.getCoverImage());
        article.setCategory(req.getCategory());
        if (req.getStatus() != null) {
            article.setStatus(req.getStatus());
            if (req.getStatus() == NewsStatus.PUBLISHED && article.getPublishedAt() == null)
                article.setPublishedAt(LocalDateTime.now());
        }
        newsRepo.save(article);
        return ResponseEntity.ok(ApiResponse.ok("Article updated", toResponse(article)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete article (admin)")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        newsRepo.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Deleted", id));
    }

    private NewsResponse toResponse(NewsArticle a) {
        return NewsResponse.builder()
                .id(a.getId()).title(a.getTitle()).slug(a.getSlug())
                .summary(a.getSummary()).content(a.getContent())
                .coverImage(a.getCoverImage()).category(a.getCategory())
                .status(a.getStatus()).publishedAt(a.getPublishedAt())
                .createdAt(a.getCreatedAt()).build();
    }
}
