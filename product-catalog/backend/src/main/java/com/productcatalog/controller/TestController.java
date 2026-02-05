package com.productcatalog.controller;

import com.productcatalog.entity.User;
import com.productcatalog.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class TestController {
    
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    
    @GetMapping("/hash")
    public String generateHash(@RequestParam String password) {
        return passwordEncoder.encode(password);
    }
    
    @GetMapping("/verify")
    public boolean verifyPassword(@RequestParam String raw, @RequestParam String encoded) {
        return passwordEncoder.matches(raw, encoded);
    }
    
    @PostMapping("/reset-passwords")
    @Transactional
    public String resetPasswords() {
        // Найти или создать admin
        User admin = userRepository.findByUsername("admin")
                .orElseGet(() -> {
                    User newAdmin = new User();
                    newAdmin.setUsername("admin");
                    newAdmin.setRole(com.productcatalog.enums.Role.ADMIN);
                    return newAdmin;
                });
        
        // Найти или создать user
        User user = userRepository.findByUsername("user")
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setUsername("user");
                    newUser.setRole(com.productcatalog.enums.Role.USER);
                    return newUser;
                });
        
        // Установить пароли
        admin.setPassword(passwordEncoder.encode("admin"));
        user.setPassword(passwordEncoder.encode("user"));
        
        // Сохранить
        userRepository.save(admin);
        userRepository.save(user);
        
        return "Passwords reset! Login with -> admin:admin OR user:user";
    }
}
