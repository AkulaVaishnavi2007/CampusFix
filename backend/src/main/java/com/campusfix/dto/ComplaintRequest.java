package com.campusfix.dto;
import jakarta.validation.constraints.*;
public record ComplaintRequest(@NotBlank @Size(max=255) String title, @NotBlank @Size(max=2000) String description,
    @NotBlank @Size(max=255) String location, @NotBlank @Size(max=255) String imageUrl, @NotNull Long categoryId) {}