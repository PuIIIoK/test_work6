package com.productcatalog.service;

import com.productcatalog.config.FileStorageConfig;
import com.productcatalog.exception.ValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FileStorageService {

    private final FileStorageConfig fileStorageConfig;

    public String storeFile(MultipartFile file) {
        // Валидация файла
        if (file.isEmpty()) {
            throw new ValidationException("Файл пустой");
        }

        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
        
        // Проверка расширения
        String extension = getFileExtension(originalFilename);
        if (!isImageFile(extension)) {
            throw new ValidationException("Разрешены только изображения (jpg, jpeg, png, gif, webp)");
        }

        try {
            // Генерация уникального имени файла
            String filename = UUID.randomUUID().toString() + "." + extension;
            
            // Путь для сохранения
            Path targetLocation = Paths.get(fileStorageConfig.getUploadDir()).resolve(filename);
            
            // Копирование файла
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            
            // Возврат URL для доступа
            return "/uploads/" + filename;
        } catch (IOException ex) {
            throw new ValidationException("Не удалось сохранить файл: " + ex.getMessage());
        }
    }

    public void deleteFile(String fileUrl) {
        if (fileUrl == null || fileUrl.isEmpty()) {
            return;
        }

        try {
            String filename = fileUrl.replace("/uploads/", "");
            Path filePath = Paths.get(fileStorageConfig.getUploadDir()).resolve(filename);
            Files.deleteIfExists(filePath);
        } catch (IOException ex) {
            // Логируем ошибку, но не прерываем выполнение
            System.err.println("Не удалось удалить файл: " + ex.getMessage());
        }
    }

    private String getFileExtension(String filename) {
        int lastDotIndex = filename.lastIndexOf('.');
        return (lastDotIndex == -1) ? "" : filename.substring(lastDotIndex + 1).toLowerCase();
    }

    private boolean isImageFile(String extension) {
        return extension.equals("jpg") || 
               extension.equals("jpeg") || 
               extension.equals("png") || 
               extension.equals("gif") ||
               extension.equals("webp");
    }
}
