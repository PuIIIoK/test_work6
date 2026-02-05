package com.productcatalog.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CategoryRequest {
    
    @NotBlank(message = "Наименование категории обязательно")
    private String name;
    
    private String description;
}
