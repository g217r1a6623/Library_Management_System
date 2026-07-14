package com.lms.Controllers;

import com.lms.Models.LoginRequest;
import com.lms.Models.RegisterRequest;
import com.lms.Models.UserAccount;
import com.lms.Services.Interfaces.UserAccountService;
import com.lms.Security.JwtUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
public class AuthController {

    private final UserAccountService userAccountService;
    private final JwtUtils jwtUtils;

    @Autowired
    public AuthController(UserAccountService userAccountService, JwtUtils jwtUtils) {
        this.userAccountService = userAccountService;
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@Valid @RequestBody LoginRequest request) {
        UserAccount user = userAccountService.authenticate(request.getEmail(), request.getPassword());
        if (user != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Login successful");
            response.put("userId", user.getUserId());
            response.put("name", user.getName());
            response.put("role", user.getRole());
            response.put("token", jwtUtils.generateToken(user.getEmail(), user.getUserId(), user.getName(), user.getRole()));
            return ResponseEntity.ok(response);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "Invalid credentials");
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@Valid @RequestBody RegisterRequest request) {
        UserAccount existing = userAccountService.findByEmail(request.getEmail());
        if (existing != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email already registered.");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        int userId = userAccountService.registerUser(
                new UserAccount(null, request.getEmail(), request.getPassword(), request.getName(), "USER")
        );

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Registration successful.");
        response.put("userId", userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> loginInfo() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Use POST /api/auth/login for login.");
        return ResponseEntity.ok(response);
    }
}
