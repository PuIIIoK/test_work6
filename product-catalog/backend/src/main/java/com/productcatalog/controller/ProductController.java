package com.productcatalog.controller;

import com.productcatalog.dto.request.ProductRequest;
import com.productcatalog.dto.response.ProductResponse;
import com.productcatalog.service.FileStorageService;
import com.productcatalog.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Products", description = "Управление продуктами")
public class ProductController {

    private final ProductService productService;
    private final FileStorageService fileStorageService;

    @GetMapping
    @Operation(summary = "Поиск продуктов с фильтрами", description = "Доступно для USER и ADMIN. Фильтры опциональны.")
    public ResponseEntity<List<ProductResponse>> searchProducts(
            @Parameter(description = "ID категории") @RequestParam(required = false) Long categoryId,
            @Parameter(description = "Название продукта") @RequestParam(required = false) String name,
            @Parameter(description = "Минимальная цена") @RequestParam(required = false) BigDecimal priceFrom,
            @Parameter(description = "Максимальная цена") @RequestParam(required = false) BigDecimal priceTo) {
        return ResponseEntity.ok(productService.searchProducts(categoryId, name, priceFrom, priceTo));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Получить продукт по ID", description = "Доступно для USER и ADMIN")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    @PostMapping
    @Operation(summary = "Создать продукт", description = "Доступно только для ADMIN. Категория обязательна.")
    public ResponseEntity<ProductResponse> createProduct(@Valid @RequestBody ProductRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.createProduct(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Обновить продукт", description = "Доступно только для ADMIN")
    public ResponseEntity<ProductResponse> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequest request) {
        return ResponseEntity.ok(productService.updateProduct(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Удалить продукт", description = "Доступно только для ADMIN")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/image")
    @Operation(summary = "Загрузить изображение для продукта", description = "Доступно только для ADMIN")
    public ResponseEntity<ProductResponse> uploadImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        String imageUrl = fileStorageService.storeFile(file);
        productService.updateProductImage(id, imageUrl);
        return ResponseEntity.ok(productService.getProductById(id));
    }
}
