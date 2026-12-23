package com.example.demo.service;

import com.example.demo.DTO.SignupProfileDTO;
import com.example.demo.models.User;  // Assume you have a User entity
import com.example.demo.models.UserProfile;
import com.example.demo.repository.UserProfileRepository;
import com.example.demo.repository.UserRepository;  // Assume you have this
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;  // For password hashing
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class AuthenticationService {

    @Autowired
    private AuthenticationManager authenticationManager;  // From Spring Security config

    @Autowired
    private UserRepository userRepository;  // For user lookup if needed

    @Autowired
    private UserProfileRepository userProfileRepository; 

    @Autowired
    private PasswordEncoder passwordEncoder;  // For setPassword hashing

    private static final Key SECRET_KEY = Keys.secretKeyFor(SignatureAlgorithm.HS512);  // Secure this in env vars
    private static final long EXPIRATION_TIME = 86400000;  // 24 hours in ms

    public Long createUserAndProfile(SignupProfileDTO dto) {

        // Basic validation
        if (dto.username() == null || dto.username().trim().isEmpty()) {
            throw new IllegalArgumentException("Username is required");
        }
        if (dto.email() == null || dto.email().trim().isEmpty()) {
            throw new IllegalArgumentException("Email is required");
        }

        // Check uniqueness
        if (userRepository.existsByUsername(dto.username())) {
            throw new RuntimeException("Username already taken");
        }
        if (userRepository.existsByEmail(dto.email())) {
            throw new RuntimeException("Email already in use");
        }

        User user = new User();
        user.setUsername(dto.username());
        user.setEmail(dto.email());
        user.setPassword(null);           // password set later
        user.setEnabled(true);

        User savedUser = userRepository.save(user);

        // Create and fill profile
        UserProfile profile = new UserProfile();
        profile.setUser(savedUser);

        profile.setName(dto.name());
        profile.setGender(dto.gender());
        profile.setDob(dto.dob());
        profile.setLocality(dto.locality());
        profile.setLetThemKnow(dto.letThemKnow());
        profile.setHobbies(dto.hobbies());
        profile.setInterests(dto.interests());
        profile.setGoals(dto.goals());
        profile.setFreeHoursFrom(dto.freeHoursFrom());
        profile.setFreeHoursTo(dto.freeHoursTo());

        userProfileRepository.save(profile);

        return savedUser.getId();
    }

    // Existing setPassword method (assuming it hashes the password)
    public void setPassword(Long userId, String password) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(passwordEncoder.encode(password));
        userRepository.save(user);
    }

    // New authenticate method for login
    public String authenticate(String username, String password) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password)
            );
            // If authentication succeeds, generate JWT token
            Map<String, Object> claims = new HashMap<>();
            // Add any custom claims if needed, e.g., roles
            return Jwts.builder()
                    .setClaims(claims)
                    .setSubject(username)
                    .setIssuedAt(new Date(System.currentTimeMillis()))
                    .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                    .signWith(SECRET_KEY)
                    .compact();
        } catch (AuthenticationException e) {
            throw new RuntimeException("Invalid username or password");
        }
    }
}