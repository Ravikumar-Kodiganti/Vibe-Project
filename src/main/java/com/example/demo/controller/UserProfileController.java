package com.example.demo.controller;

import com.example.demo.DTO.SignupProfileDTO;
import com.example.demo.models.User;
import com.example.demo.models.UserProfile;
import com.example.demo.service.AuthenticationService;
import com.example.demo.service.UserProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profiles")
@RequiredArgsConstructor
//@CrossOrigin(origins = "*")   // adjust for production
public class UserProfileController {

    private final UserProfileService userProfileService;
    private final AuthenticationService authService;   // for creating user + profile together

    /**
     * Step 1: Create user + profile (signup without password)
     * Returns userId so frontend can proceed to set-password
     */
    @PostMapping("/signup")
    public ResponseEntity<Map<String, Long>> createProfile(@RequestBody SignupProfileDTO dto) {
        Long userId = authService.createUserAndProfile(dto);
        return ResponseEntity.ok(Map.of("userId", userId));
    }

    /**
     * Get full profile by user ID
     */
    @GetMapping("/{userId}")
    public ResponseEntity<UserProfile> getProfile(@PathVariable Long userId) {
        UserProfile profile = userProfileService.getProfileByUserId(userId);
        if (profile == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(profile);
    }

    /**
     * Optional: Update profile (e.g., edit name, hobbies, etc.)
     */
    @PutMapping("/{userId}")
    public ResponseEntity<UserProfile> updateProfile(
            @PathVariable Long userId,
            @RequestBody UserProfile updatedProfile) {

        UserProfile existing = userProfileService.getProfileByUserId(userId);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        // Update only allowed fields (avoid overwriting user reference)
        existing.setName(updatedProfile.getName());
        existing.setGender(updatedProfile.getGender());
        existing.setDob(updatedProfile.getDob());
        existing.setLocality(updatedProfile.getLocality());
        existing.setLetThemKnow(updatedProfile.getLetThemKnow());
        existing.setHobbies(updatedProfile.getHobbies());
        existing.setInterests(updatedProfile.getInterests());
        existing.setGoals(updatedProfile.getGoals());
        existing.setFreeHoursFrom(updatedProfile.getFreeHoursFrom());
        existing.setFreeHoursTo(updatedProfile.getFreeHoursTo());

        UserProfile saved = userProfileService.save(existing);
        return ResponseEntity.ok(saved);
    }
}