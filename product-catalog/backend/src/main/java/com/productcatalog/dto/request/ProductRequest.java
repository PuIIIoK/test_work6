package com.productcatalog.dto.request;

import com.productcatalog.enums.ProductStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductRequest {
    
    @NotBlank(message = "Наименование продукта обязательно")
    private String name;
    
    private String description;
    
    @NotNull(message = "Цена обязательна")
    @Positive(message = "Цена должна быть положительной")
    private BigDecimal price;
    
    @NotNull(message = "ID категории обязателен")
    private Long categoryId;
    
    private ProductStatus status;
}
