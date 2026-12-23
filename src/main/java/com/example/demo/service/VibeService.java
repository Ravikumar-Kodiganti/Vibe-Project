package com.example.demo.service;

import com.example.demo.DTO.VibeCreateDTO;
import com.example.demo.models.User;
import com.example.demo.models.Vibe;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.VibeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VibeService {

    private final VibeRepository vibeRepository;
    private final UserRepository userRepository;

    private static final String UPLOAD_DIR = "uploads/vibes/";

    @Transactional
    public Vibe createVibe(VibeCreateDTO dto, MultipartFile mediaFile) {
        // Get current user from JWT
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Vibe vibe = new Vibe();
        vibe.setUser(user);
        vibe.setText(dto.getText());
        vibe.setInterest(dto.getInterest());
        vibe.setGoal(dto.getGoal());
        vibe.setTags(dto.getTags());
        vibe.setVisibility(dto.getVisibility());
        vibe.setApproved(false);  // pending review

        if (mediaFile != null && !mediaFile.isEmpty()) {
            vibe.setMediaUrl(uploadMedia(mediaFile));
        }

        return vibeRepository.save(vibe);
    }

    private String uploadMedia(MultipartFile file) {
        try {
            Files.createDirectories(Paths.get(UPLOAD_DIR));
            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR + fileName);
            Files.copy(file.getInputStream(), filePath);
            return "/uploads/vibes/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload media", e);
        }
    }
}