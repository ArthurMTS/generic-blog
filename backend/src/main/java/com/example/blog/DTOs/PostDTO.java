package com.example.blog.DTOs;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.Date;
import java.util.List;

public record PostDTO(
        @NotBlank String title,
        @NotBlank String body,
        @NotBlank String author,
        @NotNull Date date,
        @NotNull List<String> tags
) {}
