package com.example.demo.DTO;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * DTO for receiving signup profile data from frontend
 * (all fields from the original signup form except password)
 */
public record SignupProfileDTO(
    String username,          // ← added
    String email,             // ← added
    String name,
    String gender,
    LocalDate dob,
    String locality,
    String letThemKnow,
    String hobbies,
    String interests,
    String goals,
    LocalTime freeHoursFrom,
    LocalTime freeHoursTo
) {
}