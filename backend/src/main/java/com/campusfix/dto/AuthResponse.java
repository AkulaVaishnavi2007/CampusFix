package com.campusfix.dto;
import com.campusfix.enums.*;
public record AuthResponse(String token, String email, Role role) {}
