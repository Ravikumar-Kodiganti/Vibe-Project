package com.example.demo.controller;

import com.example.demo.DTO.VibeCreateDTO;
import com.example.demo.models.Vibe;
import com.example.demo.service.VibeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/vibes")
@RequiredArgsConstructor
public class VibeController {

    private final VibeService vibeService;

    @PostMapping("/create")
    public ResponseEntity<Vibe> createVibe(
            @RequestPart("vibe") VibeCreateDTO dto,
            @RequestPart(value = "media", required = false) MultipartFile mediaFile) {
        Vibe saved = vibeService.createVibe(dto, mediaFile);
        return ResponseEntity.ok(saved);
    }
}