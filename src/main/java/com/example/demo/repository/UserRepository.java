package com.example.demo.repository;

import com.example.demo.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Find user by username (used for login)
     */
    Optional<User> findByUsername(String username);

    /**
     * Optional: find by email if you decide to allow email login
     */
    Optional<User> findByEmail(String email);

    /**
     * Check if username already exists (useful during registration)
     */
    boolean existsByUsername(String username);

    /**
     * Check if email already exists (if using email)
     */
    boolean existsByEmail(String email);
}