package com.campusfix.service;
import org.springframework.stereotype.Service;
import com.campusfix.dto.*;
import com.campusfix.enums.*;
import com.campusfix.entity.*;
import com.campusfix.repository.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import com.campusfix.security.JwtService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.beans.factory.annotation.Value;
@Service
public class AuthService implements CommandLineRunner {
    private final UserService userService;
    private final UserRepository users;
    private final AuthenticationManager manager;
    private final JwtService jwt;
    @Value("${admin.email}") private String adminEmail;
    @Value("${admin.password}") private String adminPassword;
    public AuthService(UserService userService, UserRepository users, AuthenticationManager manager, JwtService jwt) {
        this.userService = userService; this.users = users; this.manager = manager; this.jwt = jwt;
    }
    public AuthResponse register(RegisterRequest r) { return token(userService.create(r, Role.STUDENT)); }
    public AuthResponse login(LoginRequest r) {
        String email = r.email().toLowerCase();
        manager.authenticate(new UsernamePasswordAuthenticationToken(email, r.password()));
        return token(userService.byEmail(email));
    }
    private AuthResponse token(User u) { return new AuthResponse(jwt.generate(u.getEmail()), u.getEmail(), u.getRole()); }
    @Value("${app.strict-secrets:false}") private boolean strict;
    @Override public void run(String... args) {
        if (strict && adminPassword.equals("Admin@12345"))
            throw new IllegalStateException("Set ADMIN_PASSWORD to your own strong password");
        if (!users.existsByEmail(adminEmail))
            userService.create(new RegisterRequest("Admin", adminEmail, adminPassword), Role.ADMIN);
    }
}
