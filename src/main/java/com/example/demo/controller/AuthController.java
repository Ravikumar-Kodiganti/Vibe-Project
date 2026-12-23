package com.example.demo.controller;


import com.example.demo.DTO.LoginDTO;
import com.example.demo.service.AuthenticationService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
//@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthenticationService authService;

    @PostMapping("/set-password")
    public ResponseEntity<Map<String, String>> setPassword(@RequestBody SetPasswordDTO dto) {
        authService.setPassword(dto.userId(), dto.password());
        return ResponseEntity.ok(Map.of("message", "Password set successfully"));
    }
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginDTO dto) {
        // Call the service to authenticate and get a token (implement in AuthenticationService)
        String token = authService.authenticate(dto.username(), dto.password());
        return ResponseEntity.ok(Map.of("token", token));
    }
}

// DTO for set-password
record SetPasswordDTO(Long userId, String password) {}