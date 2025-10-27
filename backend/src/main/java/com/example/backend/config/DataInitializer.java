package com.example.backend.config;

import com.example.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {
    @Autowired
    private UserService userService;

    @Bean
    public ApplicationRunner initializer() {
        return args -> {
            userService.createUser("test@example.com", "123456");
        };
    }
}