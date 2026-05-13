package com.ecommerce.controller;

import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    // Mock users for demonstration
    private static final Map<String, String> users = new HashMap<>();
    
    static {
        users.put("admin@ecommerce.com", "admin123");
        users.put("user@ecommerce.com", "user123");
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        
        Map<String, Object> response = new HashMap<>();
        if (users.containsKey(email) && users.get(email).equals(password)) {
            response.put("success", true);
            response.put("message", "Login successful");
            response.put("user", Map.of("email", email, "role", email.contains("admin") ? "ADMIN" : "USER"));
        } else {
            response.put("success", false);
            response.put("message", "Invalid credentials");
        }
        return response;
    }

    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody Map<String, String> userData) {
        String email = userData.get("email");
        String password = userData.get("password");
        
        Map<String, Object> response = new HashMap<>();
        if (users.containsKey(email)) {
            response.put("success", false);
            response.put("message", "User already exists");
        } else {
            users.put(email, password);
            response.put("success", true);
            response.put("message", "Signup successful");
        }
        return response;
    }
}
