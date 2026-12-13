package com.campusfix.controller;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.campusfix.dto.*;
import com.campusfix.service.*;
import org.springframework.security.core.Authentication;
import com.campusfix.enums.*;
import org.springframework.http.HttpStatus;
@RestController @RequestMapping("/api/admin")
public class AdminController {
    private final AdminService admin;
    private final UserService users;
    public AdminController(AdminService admin, UserService users) { this.admin = admin; this.users = users; }
    @GetMapping("/complaints")
    public List<ComplaintResponse> complaints(@RequestParam(name="categoryId", required=false) Long categoryId) { return admin.complaints(categoryId); }
    @PatchMapping("/complaints/{id}/assign/{staffId}")
    public ComplaintResponse assign(@PathVariable("id") Long id, @PathVariable("staffId") Long staffId, Authentication a) { return admin.assign(id, staffId, a.getName()); }
    @PatchMapping("/complaints/{id}/status")
    public ComplaintResponse status(@PathVariable("id") Long id, @Valid @RequestBody StatusUpdateRequest r, Authentication a) { return admin.status(id, r, a.getName()); }
    @GetMapping("/dashboard") public Map<String, Long> stats() { return admin.stats(); }
    @PostMapping("/staff") @ResponseStatus(HttpStatus.CREATED)
    public UserService.UserView staff(@Valid @RequestBody RegisterRequest r) { return users.view(users.create(r, Role.STAFF).getEmail()); }
}
