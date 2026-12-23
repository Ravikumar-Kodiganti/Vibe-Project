package com.example.demo.DTO;

import com.example.demo.models.Vibe;
import lombok.Data;

@Data
public class VibeCreateDTO {
    private String text;
    private String interest;
    private String goal;
    private String tags;
    private Vibe.Visibility visibility;
}