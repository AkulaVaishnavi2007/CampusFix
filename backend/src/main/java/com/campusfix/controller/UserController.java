package com.campusfix.controller;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import com.campusfix.service.*;
import org.springframework.security.core.Authentication;
@RestController @RequestMapping("/api/users")
public class UserController {
    private final UserService users;
    public UserController(UserService users) { this.users = users; }
    @GetMapping("/me") public UserService.UserView me(Authentication a) { return users.view(a.getName()); }
    @GetMapping public List<UserService.UserView> all() { return users.all(); }
}
