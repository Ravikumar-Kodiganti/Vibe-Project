package com.example.demo.DTO;  // or put it in a separate dto package if you prefer

/**
 * DTO for login endpoint
 * Matches the payload from Angular: { "username": "...", "password": "..." }
 */
public record LoginDTO(
    String username,
    String password
) {}