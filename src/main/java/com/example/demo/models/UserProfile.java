// com.example.demo.models.UserProfile.java
package com.example.demo.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "user_profiles")
@Getter
@Setter
public class UserProfile {

    @Id
    private Long id;   // same ID as User

    @OneToOne
    @MapsId   // ← this is the key: shares the same ID as User
    @JoinColumn(name = "id")
    private User user;

    private String name;
    private String gender;

    @Column(name = "date_of_birth")
    private LocalDate dob;

    private String locality;

    @Column(length = 1000, name = "let_them_know")
    private String letThemKnow;

    private String hobbies;
    private String interests;
    private String goals;

    @Column(name = "free_hours_from")
    private LocalTime freeHoursFrom;

    @Column(name = "free_hours_to")
    private LocalTime freeHoursTo;
}