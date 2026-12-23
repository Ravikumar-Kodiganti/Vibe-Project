package com.example.demo.repository;

import com.example.demo.models.Vibe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VibeRepository extends JpaRepository<Vibe, Long> {
    List<Vibe> findByUserId(Long userId);
    List<Vibe> findByApprovedTrueAndVisibility(Vibe.Visibility visibility);
}