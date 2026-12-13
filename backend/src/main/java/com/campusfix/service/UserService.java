package com.campusfix.service;
import java.util.*;
import org.springframework.stereotype.Service;
import com.campusfix.entity.*;
import com.campusfix.repository.*;
import com.campusfix.exception.*;
import com.campusfix.enums.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.campusfix.dto.*;
@Service
public class UserService {
    public record UserView(Long id, String name, String email, Role role) {
        static UserView from(User u) { return new UserView(u.getId(), u.getName(), u.getEmail(), u.getRole()); }
    }
    private final UserRepository users;
    private final PasswordEncoder encoder;
    public UserService(UserRepository users, PasswordEncoder encoder) { this.users = users; this.encoder = encoder; }
    public User byEmail(String email) {
        return users.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
    public User create(RegisterRequest r, Role role) {
        String email = r.email().toLowerCase();
        if (users.existsByEmail(email)) throw new BadRequestException("Email already registered");
        var u = new User();
        u.setName(r.name()); u.setEmail(email); u.setPassword(encoder.encode(r.password())); u.setRole(role);
        return users.save(u);
    }
    public UserView view(String email) { return UserView.from(byEmail(email)); }
    public List<UserView> all() { return users.findAll().stream().map(UserView::from).toList(); }
}
