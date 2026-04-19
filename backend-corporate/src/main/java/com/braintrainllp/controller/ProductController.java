package com.braintrainllp.controller;
import com.braintrainllp.dto.request.ProductRequest;
import com.braintrainllp.dto.response.*;
import com.braintrainllp.entity.Product;
import com.braintrainllp.repository.ProductRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;
@RestController @RequestMapping("/api/v1/products") @RequiredArgsConstructor
@Tag(name = "Products", description = "Products and initiatives")
public class ProductController {
    private final ProductRepository repo;
    @GetMapping public ResponseEntity<ApiResponse<List<ProductResponse>>> list() {
        List<ProductResponse> list = repo.findByActiveTrueOrderByOrderIndexAsc().stream().map(p ->
            ProductResponse.builder().id(p.getId()).name(p.getName()).slug(p.getSlug())
                .tagline(p.getTagline()).description(p.getDescription()).logoUrl(p.getLogoUrl())
                .websiteUrl(p.getWebsiteUrl()).category(p.getCategory())
                .featured(p.isFeatured()).orderIndex(p.getOrderIndex()).build()
        ).collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.ok(list));
    }
    @PostMapping public ResponseEntity<ApiResponse<Product>> create(@Valid @RequestBody ProductRequest req) {
        String slug = req.getName().toLowerCase().replaceAll("[^a-z0-9]+", "-");
        Product p = Product.builder().name(req.getName()).slug(slug).tagline(req.getTagline())
            .description(req.getDescription()).logoUrl(req.getLogoUrl()).websiteUrl(req.getWebsiteUrl())
            .category(req.getCategory()).orderIndex(req.getOrderIndex()).featured(req.isFeatured()).build();
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Product created", repo.save(p)));
    }
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        repo.deleteById(id); return ResponseEntity.ok(ApiResponse.ok("Deleted", id));
    }
}
