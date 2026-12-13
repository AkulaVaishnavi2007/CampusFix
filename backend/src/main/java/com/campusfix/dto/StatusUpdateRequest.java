package com.campusfix.dto;
import jakarta.validation.constraints.*;
import com.campusfix.enums.*;
public record StatusUpdateRequest(@NotNull ComplaintStatus status, @Size(max=255) String remarks) {}
