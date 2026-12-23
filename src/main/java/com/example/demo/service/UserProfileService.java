package com.example.demo.service;

import com.example.demo.models.User;
import com.example.demo.models.UserProfile;
import com.example.demo.repository.UserProfileRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserProfileService {

    private final UserProfileRepository profileRepository;
    private final UserRepository userRepository;

    /**
     * Get the profile for a given user ID
     * @return UserProfile or null if not found
     */
    public UserProfile getProfileByUserId(Long userId) {
        return profileRepository.findByUserId(userId).orElse(null);
    }

    /**
     * Get profile or throw exception if not found
     */
    public UserProfile getProfileOrThrow(Long userId) {
        return profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found for user ID: " + userId));
    }

    /**
     * Save or update the profile
     * @return saved UserProfile
     */
    @Transactional
    public UserProfile save(UserProfile profile) {
        if (profile.getUser() == null || profile.getUser().getId() == null) {
            throw new IllegalArgumentException("User must be set before saving profile");
        }

        User user = userRepository.findById(profile.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        profile.setUser(user);
        return profileRepository.save(profile);
    }

    /**
     * Create a new profile for an existing user
     */
    @Transactional
    public UserProfile createProfileForUser(Long userId, UserProfile profile) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));

        profile.setUser(user);
        return profileRepository.save(profile);
    }

    /**
     * Delete profile (usually only when user is deleted)
     */
    @Transactional
    public void deleteByUserId(Long userId) {
        profileRepository.findByUserId(userId)
                .ifPresent(profileRepository::delete);
    }
}