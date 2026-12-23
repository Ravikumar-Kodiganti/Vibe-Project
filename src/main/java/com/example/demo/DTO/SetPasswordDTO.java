package com.example.demo.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SetPasswordDTO {
    private Long userId;
    private String password;
}

