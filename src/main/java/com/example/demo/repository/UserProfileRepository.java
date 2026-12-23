package com.example.demo.repository;

import com.example.demo.models.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {

    /**
     * Find profile by the associated user ID
     * (most common query when you know the user)
     */
    Optional<UserProfile> findByUserId(Long userId);

    /**
     * Check if a profile already exists for a given user
     */
    boolean existsByUserId(Long userId);

    /**
     * Optional: delete profile by user ID
     * (useful when deleting user)
     */
    void deleteByUserId(Long userId);
}